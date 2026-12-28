import bpy, os, math
from mathutils import Vector

OUT = r"D:\BlackPearl\public\models"
os.makedirs(OUT, exist_ok=True)

def mat(name, color, metallic=0.0, rough=0.6):
    m=bpy.data.materials.get(name) or bpy.data.materials.new(name); m.diffuse_color=(*color,1); m.metallic=metallic; m.roughness=rough; return m
carbon=mat('Carbon',(0.025,0.03,0.035),0.35,.48); copper=mat('Copper',(0.52,0.18,0.045),0.8,.3); shell=mat('Shell',(0.48,0.22,0.08),0,.72); steel=mat('Steel',(.18,.2,.22),.65,.35); ivory=mat('Marking',(.7,.62,.48),.1,.45)

def clear():
    bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
    for d in (bpy.data.meshes, bpy.data.curves, bpy.data.materials, bpy.data.cameras, bpy.data.lights):
        pass
def cube(n, loc, scale, material, bevel=.08):
    bpy.ops.mesh.primitive_cube_add(location=loc); o=bpy.context.object; o.name=n; o.scale=scale; bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    if bevel: mod=o.modifiers.new('Soft industrial edges','BEVEL'); mod.width=bevel; mod.segments=2
    o.data.materials.append(material); return o
def cyl(n, loc, radius, depth, material, rot=None):
    bpy.ops.mesh.primitive_cylinder_add(vertices=16, radius=radius, depth=depth, location=loc, rotation=rot or (0,0,0)); o=bpy.context.object; o.name=n; o.data.materials.append(material); return o
def torus(loc, major, minor, material, rot=(0,0,0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=major, minor_radius=minor, major_segments=24, minor_segments=8, location=loc, rotation=rot); o=bpy.context.object; o.data.materials.append(material); return o
def ground(): cube('Facility floor',(0,0,-.12),(4,3,.12),steel,.03)
def shells(count=10, x=0, y=0):
    for i in range(count):
        a=i*2.4; bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=6, location=(x+math.cos(a)*(.7+(i%3)*.25), y+math.sin(a)*(.45+(i%2)*.2), .18+(i%3)*.12), scale=(.28,.22,.12)); o=bpy.context.object; o.data.materials.append(shell)
def export(name):
    bpy.ops.object.select_all(action='SELECT'); bpy.context.view_layer.objects.active=bpy.context.selected_objects[0]
    bpy.ops.export_scene.gltf(filepath=os.path.join(OUT,name+'.glb'), export_format='GLB', export_draco_mesh_compression_enable=True, export_draco_mesh_compression_level=6)

scenes=[
('collection-yard', lambda: (ground(), cube('Receiving bay',(0,1.5,1.1),(2.8,.12,1.1),steel), shells(12))),
('transportation', lambda: (ground(), cube('Truck body',(0,0,.7),(2.2,1,.55),steel), cube('Cargo bed',(0,0,1.35),(1.7,.85,.12),copper), [cyl('Wheel',(x,y,.35),.38,.22,carbon,(math.pi/2,0,0)) for x in (-1.5,1.5) for y in (-.95,.95)], shells(8,0,0))),
('carbonization-furnace', lambda: (ground(), cyl('Furnace',(0,0,1.4),1.25,2.5,steel), torus((0,0,1.4),1.26,.08,copper), cyl('Chamber',(0,0,1.4),.9,2.55,carbon), [cyl('Pipe',(x,0,2.8),.12,1.5,copper) for x in (-.7,.7)])),
('manufacturing-factory', lambda: (ground(), cube('Factory line',(0,0,.8),(2.8,.5,.35),steel), [cyl('Screen',(x,0,1.35),.38,.8,copper,(0,math.pi/2,0)) for x in (-1.8,0,1.8)], cube('Control panel',(0,-1.2,1.1),(.5,.12,.7),ivory))),
('finished-charcoal', lambda: (ground(), [cyl('Charcoal sack',(x,0,.6),.45,1.0,carbon) for x in (-1.2,0,1.2)], [torus((x,0,1.12),.45,.035,copper) for x in (-1.2,0,1.2)])),
('distribution-warehouse', lambda: (ground(), [cube('Pallet',(x,y,.25),(.65,.5,.12),shell) for x in (-1.8,0,1.8) for y in (-1,1)], [cube('Pallet stack',(x,y,.8),(.5,.4,.45),carbon) for x in (-1.8,0,1.8) for y in (-1,1)], cube('Warehouse wall',(0,2.6,1.4),(4,.12,1.5),steel))),
]
for name, build in scenes:
    clear(); build(); export(name)
print('EXPORTED', [n for n,_ in scenes])
