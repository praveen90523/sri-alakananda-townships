const fs=require('fs'),path=require('path'),crypto=require('crypto')
const dep=require('module').createRequire(path.resolve('../frontend/package.json'))
const sharp=dep('sharp'),{chromium}=dep('playwright-core')
const base='https://www.srialakanandatownships.in/'
const files=new Map(),pages=[],failed=[],seen=new Map(),images=[]
function add(url,page,name){
 try{
 let u=new URL(url,base)
 if(u.pathname==='/_next/image')return add(u.searchParams.get('url'),page,name)
 if(!['res.cloudinary.com','images.unsplash.com','img.youtube.com','i.ytimg.com',new URL(base).hostname].includes(u.hostname))return
 if(u.hostname==='images.unsplash.com'){if(!u.pathname.startsWith('/photo-'))return;u.search=''}
 else if(!/\.(jpg|jpeg|png|gif|webp|svg|avif|ico)$/i.test(u.pathname))return
 let key=u.href
 if(key.includes("$%7B"))return
 if(!files.has(key))files.set(key,{name,pages:new Set()})
 files.get(key).pages.add(page)
 }catch{}
}
for(const dir of ['frontend/public','frontend/src','backend']){
 for(const f of fs.readdirSync('../'+dir,{recursive:true})){
 if(/node_modules|\.git/.test(f))continue
 const source=dir+'/'+f.replaceAll('\\','/')
 if(dir==='frontend/public'){add(f.replaceAll('\\','/'),source);continue}
 if(!/\.(?:tsx?|jsx?|json|css|html)$/.test(f))continue
 for(const line of fs.readFileSync('../'+source,'utf8').split('\n')){
 for(const [url] of line.matchAll(/https:\/\/(?:res\.cloudinary\.com|images\.unsplash\.com|img\.youtube\.com)\/[^"'`\s]+/g))add(url,source,line.match(/"([\w-]+)":\s*"https/)?.[1])
 const id=line.match(/youtubeId:\s*"([\w-]{11})"/)?.[1]
 if(id)add('https://img.youtube.com/vi/'+id+'/maxresdefault.jpg',source,'video-'+id)
 }
 }
}
async function main(){
 const b=await chromium.launch({channel:'chrome',headless:true})
 const queue=new Set([base])
 async function crawl(){
 const p=await b.newPage()
 await p.route('**/*',r=>['image','media','font'].includes(r.request().resourceType())?r.abort():r.continue())
 while(queue.size&&pages.length<120){
 const url=queue.values().next().value;queue.delete(url);pages.push(url)
 try{
 const res=await p.goto(url,{waitUntil:'domcontentloaded',timeout:16000})
 if(!res.ok())throw Error(res.status())
 await p.waitForTimeout(450)
 const data=await p.evaluate(()=>({links:[...document.links].map(a=>a.href),urls:[...document.querySelectorAll('img,source,meta[property="og:image"],link[rel*="icon"]')].flatMap(i=>[i.src,i.href,i.content,i.dataset.src,...(i.srcset||'').split(',').map(s=>s.trim().split(' ')[0])]).concat([...document.querySelectorAll('*')].map(e=>getComputedStyle(e).backgroundImage.match(/url\("(.+?)"\)/)?.[1]))}))
 for(const link of data.links)if(link.startsWith('https://www.srialakanandatownships.in/')&&!link.includes('/admin')&&!/\.(pdf|zip)/i.test(link)){
 const clean=link.split(/[?#]/)[0];if(!pages.includes(clean))queue.add(clean)}
 for(const src of data.urls)if(src)add(src,url)
 }catch(e){failed.push([url,e.message.slice(0,100)])}
 }
 }
 await Promise.all([crawl(),crawl(),crawl()])
 console.log('pages',pages.length,'sources',files.size)
 const api=await b.newContext()
 const list=[...files]
 async function copy(){
 while(list.length){
 let [url,info]=list.shift()
 try{
 const local='../frontend/public/'+new URL(url).pathname.slice(1)
 let bytes
 if(url.startsWith(base)&&fs.existsSync(local))bytes=fs.readFileSync(local)
 else{
 let r=await api.request.get(url,{timeout:30000})
 if(!r.ok()&&url.includes('maxresdefault')){url=url.replace('maxresdefault','hqdefault');r=await api.request.get(url)}
 if(!r.ok())throw Error('HTTP '+r.status())
 bytes=await r.body()
 }
 const hash=crypto.createHash('sha256').update(bytes).digest('hex')
 if(seen.has(hash)){seen.get(hash).duplicates.push(url);continue}
 const {width,height,format}=await sharp(bytes).metadata()
 if(seen.has(hash)){seen.get(hash).duplicates.push(url);continue}
 const id=info.name||(url.includes('3813bf29')?'narava-layout-reference-unverified':url.includes('ChatGPT_Image')?'banner-'+hash.slice(0,7):path.parse(new URL(url).pathname).name.replace(/[^\w-]/g,'-'))
 const category=/logo|favicon|touch-icon|social-card/.test(id)?'branding':/layout-reference|master-plan/.test(id)?'master-plans':url.includes('unsplash')?'backgrounds':/ytimg|youtube/.test(url)?'video-thumbnails':id.includes('banner')?'hero':'projects'
 const filename=id+'-'+hash.slice(0,6)+'.'+format
 const localPath='original/'+category+'/'+filename
 const optimized='optimized/'+category+'/'+filename+'.webp'
 const obj={id,filename,category,sourcePage:[...info.pages],originalUrl:url,localPath,optimized,width,height,fileSize:bytes.length,sha256:hash,duplicates:[],status:'copied'}
 seen.set(hash,obj)
 for(const f of [localPath,optimized])fs.mkdirSync(path.dirname(f),{recursive:true})
 fs.writeFileSync(localPath,bytes)
 await sharp(bytes).rotate().resize({width:1920,height:1920,fit:'inside',withoutEnlargement:true}).webp({quality:87}).toFile(optimized)
 images.push(obj)
 }catch(e){failed.push([url,e.message.slice(0,150)])}
 }
 }
 await Promise.all([copy(),copy(),copy()])
 await b.close()
 fs.writeFileSync('image-manifest.json',JSON.stringify({images,pages,failed},null,2))
 console.log(images.length,failed)
}
main().catch(e=>{console.error(e);process.exit(1)})
