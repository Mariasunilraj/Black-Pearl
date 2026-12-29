import bpy, os, math
OUT=r"D:\BlackPearl\public\models"; os.makedirs(OUT,exist_ok=True)
def M(n,c,m=0,r=.7):
 x=bpy.data.materials.get(n) or bpy.data.materials.new(n); x.diffuse_color=(*c,1); x.metallic=m; x.roughness=r; return x
dark=M('Charcoal',(.02,.016,.012),0,.95); steel=M('Steel',(.18,.2,.22),.7,.32); copper=M('Copper',(.6,.2,.04),.75,.3); green=M('Floor',(.08,.16,.1),0,1)
def clear(): bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
def cube(n,p,s,m):
 bpy.ops.mesh.primitive_cube_add(location=p); o=bpy.context.object; o.name=n; o.scale=s; bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); o.data.materials.append(m); b=o.modifiers.new('Soft edges','BEVEL'); b.width=.06; b.segments=2
def cyl(n,p,r,d,m,rot=(0,0,0)):
 bpy.ops.mesh.primitive_cylinder_add(vertices=20,radius=r,depth=d,location=p,rotation=rot); o=bpy.context.object; o.name=n; o.data.materials.append(m)
def piece(p,s=(.3,.2,.14)):
 bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1,radius=1,location=p); o=bpy.context.object; o.scale=s; bpy.ops.object.transform_apply(location=False,rotation=False,scale=True); o.data.materials.append(dark)
def export(i): bpy.ops.object.select_all(action='SELECT'); bpy.context.view_layer.objects.active=bpy.context.selected_objects[0]; bpy.ops.export_scene.gltf(filepath=os.path.join(OUT,f'process-stage-{i:02}.glb'),export_format='GLB',export_draco_mesh_compression_enable=True,export_draco_mesh_compression_level=6)
for i in range(1,9):
 clear(); cube('Floor',(0,0,-.12),(4,3,.12),green)
 if i==1: cube('Weighing platform',(0,0,.2),(1.6,1,.18),steel); cube('Digital scale',(0,-1.25,.7),(.4,.2,.4),copper); [piece(p) for p in [(-.6,0,.55),(-.1,.1,.55),(.45,0,.55),(-.3,.45,.7),(.35,.5,.65)]]
 if i==2: cube('Sorting conveyor',(0,0,.75),(2.7,.45,.12),steel); [cyl('Roller',(x,0,.9),.12,.95,copper,(math.pi/2,0,0)) for x in (-2,-1,0,1,2)]; [cube('Sorting bin',(x,1.2,.45),(.55,.45,.45),copper) for x in (-1.5,0,1.5)]
 if i==3: [cube('Drying rack',(0,y,z),(2.3,.08,.08),steel) for y in (-.8,0,.8) for z in (.6,1.4,2.2)]; [piece((x,y,z),(.22,.14,.08)) for x in (-1.2,-.4,.4,1.2) for y,z in ((-.8,.75),(0,1.55),(.8,2.35))]
 if i==4: cyl('Furnace',(0,0,1.45),1.05,2.5,steel); cyl('Chamber',(0,0,1.45),.78,2.55,dark); [cyl('Heat ring',(0,0,z),1.08,.06,copper) for z in (.5,1.45,2.4)]; cyl('Chimney',(0,0,3.2),.28,1,steel)
 if i==5: [cyl('Cooling vessel',(x,0,1),.55,1.8,steel) for x in (-1.3,0,1.3)]; [cyl('Sealed lid',(x,0,1.95),.62,.1,copper) for x in (-1.3,0,1.3)]
 if i==6: cube('Screen frame',(0,0,1.2),(2.5,.7,.12),steel); cube('Screen mesh',(0,0,1.38),(2.1,.5,.025),copper); [cyl('Support',(x,0,.55),.08,1.3,steel) for x in (-1.9,1.9)]
 if i==7: cube('Packaging conveyor',(0,0,.65),(2.7,.5,.12),steel); [cyl('Charcoal bag',(x,0,1.15),.38,.85,dark) for x in (-1.6,0,1.6)]; cube('Sealing machine',(0,-.9,1.2),(.4,.18,.7),copper)
 if i==8: [cube('Pallet',(x,y,.18),(.65,.5,.12),copper) for x in (-1.8,0,1.8) for y in (-1,1)]; [cube('Pallet load',(x,y,.75),(.5,.4,.48),dark) for x in (-1.8,0,1.8) for y in (-1,1)]; cube('Dispatch truck',(0,2,1),(1.8,.65,.65),steel); cube('Truck cargo',(0,1.35,1.8),(1.5,.55,.35),copper)
 export(i)
print('EXPORTED 8 DISTINCT PROCESS SCENES')
