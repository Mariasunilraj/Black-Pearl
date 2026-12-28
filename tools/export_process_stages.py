import bpy, os, math
OUT=r"D:\BlackPearl\public\models"; os.makedirs(OUT,exist_ok=True)
def mat(n,c,m=0,r=.94):
    x=bpy.data.materials.get(n) or bpy.data.materials.new(n); x.diffuse_color=(*c,1); x.metallic=m; x.roughness=r; return x
char=mat('Coconut shell charcoal',(.035,.028,.022),0,.96); edge=mat('Warm shell edge',(.16,.07,.025),0,.86); ground=mat('Soft shadow',(.08,.14,.09),0,1)
def clear(): bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
def piece(p,s,r,i):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1,radius=1,location=p,rotation=r); o=bpy.context.object; o.name=f'Broken shell charcoal {i}'; o.scale=s; bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); o.data.materials.append(char if i%3 else edge)
def export(i):
    bpy.ops.object.select_all(action='SELECT'); bpy.context.view_layer.objects.active=bpy.context.selected_objects[0]; bpy.ops.export_scene.gltf(filepath=os.path.join(OUT,f'process-stage-{i:02}.glb'),export_format='GLB',export_draco_mesh_compression_enable=True,export_draco_mesh_compression_level=6)
layouts=[[(0,0,0),(-.7,.1,.1),(.7,.1,.1),(-.3,.45,.1),(.35,.5,.1)], [(-.8,0,0),(-.25,.2,.05),(.35,.05,.1),(.9,.25,.1),(.1,.6,.05),(-.55,.65,.1)], [(-.7,-.1,0),(.1,.05,.1),(.75,-.05,.1),(-.25,.55,.1),(.55,.65,.1)], [(-.8,0,0),(-.25,.2,.1),(.3,0,.1),(.85,.15,0),(-.35,.65,.15),(.35,.7,.1)], [(-.55,0,0),(.45,.05,.1),(-.1,.45,.15),(.8,.55,.1),(-.9,.55,.1)], [(-.75,0,0),(-.15,.15,.1),(.5,.05,.1),(.95,.45,.1),(-.4,.65,.1),(.25,.75,.1)], [(-.8,-.05,0),(.0,.15,.1),(.8,0,.1),(-.4,.55,.1),(.4,.6,.1)], [(-.7,0,0),(.0,.1,.1),(.7,0,.1),(-.3,.55,.1),(.35,.65,.1),(.0,1.0,.1)]]
for stage,layout in enumerate(layouts,1):
    clear()
    for j,(x,y,z) in enumerate(layout):
        piece((x,y,z+.18),(.38+(j%2)*.08,.22+(j%3)*.04,.16+(j%2)*.04),(j*.27,j*.43,j*.19),j)
    bpy.ops.mesh.primitive_circle_add(vertices=32,radius=1.55,fill_type='NGON',location=(0,.3,-.02)); bpy.context.object.data.materials.append(ground)
    export(stage)
print('EXPORTED 8 CHARCOAL PIECE PROCESS MODELS')
