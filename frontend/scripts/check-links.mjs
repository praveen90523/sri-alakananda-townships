import {chromium} from "playwright-core";
const browser=await chromium.launch({channel:"chrome",args:["--enable-unsafe-swiftshader"]});
const p=await browser.newPage({viewport:{width:1366,height:900}});
const root=process.env.PREVIEW_URL||"http://localhost:3091";
try{
const links=new Set();
for(const page of ["/projects","/locations","/contact","/property-guide","/about","/gallery","/blogs"]){
await p.goto(root+page,{waitUntil:"domcontentloaded",timeout:60000});
await p.waitForTimeout(650);
for(const href of await p.locator("a[href]").evaluateAll(anchors=>anchors.map(a=>a.getAttribute("href"))))if(href.startsWith("/"))links.add(href.split("#")[0].split("?")[0]);
if(page==="/projects"){await p.screenshot({path:"../docs/refined-projects.jpg"});await p.locator("header nav a[href='/projects']").first().hover();await p.waitForTimeout(400);console.log("menu links",await p.locator("header a:visible").count())}
if(page==="/contact")console.log("visit section",await p.locator("#site-visit form").count(),"WhatsApp",await p.locator('a[href*="wa.me"]').count());
}
for(const link of links){const r=await p.request.get(root+link,{timeout:30000});if(!r.ok())console.log("failed",link,r.status())}
console.log("checked",links.size);
await p.goto(root,{waitUntil:"domcontentloaded"});await p.waitForSelector(".aero canvas[data-fps]",{timeout:60000});
await p.setViewportSize({width:390,height:844});await p.waitForTimeout(1200);await p.screenshot({path:"../docs/refined-mobile.jpg"});
}finally{await browser.close()}
