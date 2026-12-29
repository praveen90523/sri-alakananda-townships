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
s=bpy.context.scene
for o in s.objects:
    if o.name.startswith(('WEB Ivory Walls','WEB Cinematic | Side','WEB P9 Forest','WEB Roof','WEB Cinematic | Upper','WEB P9 Tropical','WEB Teak Wood','WEB P8 Architectural')):
        ps=list(parts(o))
        print(o.name,len(ps),[tuple(round(i,2) for i in (*c,*d)) for c,d in ps[:8]])
    if 'SUV' in o.name or 'Sedan' in o.name:print(o.name,o.location)
