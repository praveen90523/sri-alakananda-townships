import bpy,bmesh
from mathutils import Vector
def parts(o):
    bm=bmesh.new()
    bm.from_mesh(o.data)
    unseen=set(bm.verts)
    while unseen:
        stack=[unseen.pop()]
        coords=[]
        while stack:
            v=stack.pop()
            coords.append(o.matrix_world@v.co)
            for e in v.link_edges:
                w=e.other_vert(v)
                if w in unseen:
                    unseen.remove(w)
                    stack.append(w)
        lo,hi=[Vector([f(c[i] for c in coords) for i in range(3)]) for f in (min,max)]
        yield (lo+hi)/2,hi-lo
    bm.free()
import random, math
from pathlib import Path
root=Path(__file__).resolve().parent
s=bpy.context.scene
random.seed(35)
bpy.ops.object.select_all(action='DESELECT')
def mesh(name,verts,faces,mat):
    data=bpy.data.meshes.new(name)
    data.from_pydata(verts,[],faces)
    obj=bpy.data.objects.new(name,data)
    s.collection.objects.link(obj)
    data.materials.append(mat)
    obj.select_set(True)
    return obj
leaves=bpy.data.materials.new('Canopy')
leaves.use_nodes=True
tree=leaves.node_tree
img=tree.nodes.new('ShaderNodeTexImage')
img.image=bpy.data.images.load(str(root/'leaves.png'))
img.image.pack()
bs=tree.nodes.get('Principled BSDF')
for out,inp in [('Color','Base Color'),('Alpha','Alpha')]:
    tree.links.new(img.outputs[out],bs.inputs[inp])
bs.inputs['Roughness'].default_value=.86
verts=[]
faces=[]
for o in list(s.objects):
    if not o.name.startswith(('WEB P9 Forest','WEB P9 Tropical')): continue
    for c,d in parts(o):
        if c.z<1.8: continue
        for i in range(23):
            n=Vector([random.uniform(-1,1) for _ in range(3)]).normalized()
            center=c+n*d.x*.51
            a=n.orthogonal().normalized()*d.x*random.uniform(.31,.45)
            b=n.cross(a)
            faces.append(tuple(range(len(verts),len(verts)+4)))
            verts.extend([center-a-b,center+a-b,center+a+b,center-a+b])
    for v in o.data.vertices:
        v.co += v.normal*random.uniform(-.18,.08)
canopy=mesh('Leaf clusters',verts,faces,leaves)
uv=canopy.data.uv_layers.new()
for i,loop in enumerate(uv.data):loop.uv=((0,0),(1,0),(1,1),(0,1))[i%4]
groups={}
def box(name,center,size):
    v,f=groups.setdefault(name,([],[]))
    k=len(v)
    for i in range(8):
        v.append(tuple(center[j]+size[j]*(.5 if i&(1<<j) else -.5) for j in range(3)))
    for face in [(0,2,3,1),(4,5,7,6),(0,1,5,4),(2,6,7,3),(0,4,6,2),(1,3,7,5)]:
        f.append(tuple(k+i for i in face))
for side in [-1,1]:
    for y in [-30,18]:
        def trim(x,dy,z,w,l,h,m='Bronze trim'):
            box(m,(side*x,y+dy,z),(w,l,h))
        trim(17.6,0,7.13,7.65,6.48,.08)
        trim(17,0,.35,8.2,7.18,.16,'Stone plinth')
        trim(17,0,3.42,8.36,7.36,.12)
        for level,offset in [(2,-3.7),(4.9,-3.17)]:
            for x in [15,18.5]:
                for dx in [-.86,0,.86]:trim(x+dx,offset,level,.055,.14,1.87)
                for dz in [-.92,.92]:trim(x,offset,level+dz,1.84,.24,.065)
                trim(x,offset-.18,level+.99,2.04,.67,.09,'Teak soffit')
        for i in range(11):trim(20+i*.115,-3.13,4.94,.055,.28,2.74,'Teak soffit')
        for i in range(12):trim(12.04,i*.45-2.47,4.08,.045,.045,.96)
        trim(12.04,0,4.57,.08,5.54,.06)
        for i in range(7):trim(13.83,i*.15-.45,4.98,.18,.07,2.66,'Teak soffit')
    for i in range(24):
        box('Stone plinth',(side*5.61,-49-i,.135),(1.21,.981,.16))
    for i in range(15):box('Teak soffit',(side*6.02+(i-7)*.073,-49.14,2.52),(.039,.1,4.68))
box('Approach asphalt',(0,-61,.05),(10,22,.1))
for i in range(6):box('Paint stripe',(0,-51-i*4,.105),(.1,1.5,.008))
for name,color in [('Bronze trim',(.045,.041,.034)),('Stone plinth',(.34,.32,.29)),('Teak soffit',(.32,.132,.046)),('Approach asphalt',(.068,.073,.077)),('Paint stripe',(.75,.72,.64))]:
    mat=bpy.data.materials.new(name)
    mat.use_nodes=True
    shader=mat.node_tree.nodes.get('Principled BSDF')
    shader.inputs['Base Color'].default_value=(*color,1)
    shader.inputs['Roughness'].default_value=.65
    mat.diffuse_color=(*color,1)
    mat.roughness=.42 if 'Bronze' in name else .81
    o=mesh(name,*groups[name],mat)
    mod=o.modifiers.new('Edge highlights','BEVEL')
    mod.width=.012
    mod.segments=2
for item in list(bpy.data.objects):
    if item.name in ('Plot_-1_4.001','Decorative Flower.079') and item.name not in s.objects: bpy.data.objects.remove(item,do_unlink=True);continue
    if item.name not in groups and item != canopy: item.select_set(False)
bpy.ops.export_scene.gltf(filepath=str(root.parent/'frontend/public/models/details.glb'),use_selection=True,export_apply=True,export_animations=False)
s.render.engine='CYCLES'
s.cycles.samples=4
s.cycles.use_denoising=True
s.cycles.max_bounces=4
s.cycles.transparent_max_bounces=12
s.render.resolution_x=1280
s.render.resolution_y=720
s.render.resolution_percentage=80
s.render.fps=24
s.render.frame_map_old=s.render.frame_map_new=100
s.render.use_persistent_data=True
s.world=bpy.data.worlds.new('Late afternoon')
s.world.use_nodes=True
bg=s.world.node_tree.nodes.get('Background')
bg.inputs[0].default_value=(.51,.68,.9,1)
bg.inputs[1].default_value=.62
bpy.ops.object.light_add(type='SUN',location=(25,-40,45))
sun=bpy.context.object
sun.data.energy=4
sun.data.angle=.08
sun.data.color=(1,.76,.48)
sun.rotation_euler=Vector((.75,.5,-.52)).to_track_quat('-Z','Y').to_euler()
bpy.ops.object.camera_add()
cam=s.camera=bpy.context.object
cam.data.lens=36
for frame,pos,target in [(1,(38,-81,54),(0,-7,1)),(48,(29,-74,43),(0,-11,2)),(49,(-4,-72,4),(0,-48,3)),(96,(-2,-65,3),(0,-46,3)),(97,(7.9,-41,3),(16,-30,3)),(144,(8.6,-39,2.4),(16,-30,3))]:
    cam.location=pos
    cam.rotation_euler=(Vector(target)-cam.location).to_track_quat('-Z','Y').to_euler()
    for prop in ['location','rotation_euler']:cam.keyframe_insert(data_path=prop,frame=frame)
s.frame_end=144
s.frame_set(110)
s.render.filepath=str(root/'final')+'/'
s.render.image_settings.file_format='PNG'
bpy.ops.wm.save_as_mainfile(filepath=str(root/'Showroom.blend'))
