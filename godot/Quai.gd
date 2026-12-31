extends Node3D
var player = CharacterBody3D.new()
var view = Camera3D.new()
var angle := 0.23
var pitch := -0.07
var crates: Array[RigidBody3D] = []
var hero: Node3D
var skel: Skeleton3D
var phase := 0.0
var light := OmniLight3D.new()
var cooldown := 0.0
var effect = EffekseerEmitter3D.new()
var terrain = Terrain3D.new()
var test := "--test" in OS.get_cmdline_user_args()
var frames := 0
var initial := []
var pushed := false

func block(body, size, pos):
 var cs = CollisionShape3D.new()
 cs.shape = BoxShape3D.new()
 cs.shape.size = size
 cs.position = pos
 body.add_child(cs)

func paint(c, luminous=false):
 var m = StandardMaterial3D.new()
 m.albedo_color = c
 m.roughness = 0.52
 if luminous:
  m.emission_enabled = true
  m.emission = c
  m.emission_energy_multiplier = 1.8
 return m

func box(parent,size,pos,mat):
 var n = MeshInstance3D.new()
 n.mesh = BoxMesh.new()
 n.mesh.size = size
 n.material_override = mat
 parent.add_child(n)
 n.position = pos
 return n

func island():
 terrain.free_editor_textures=false
 add_child(terrain)
 terrain.region_size = Terrain3D.SIZE_128
 terrain.material.world_background = Terrain3DMaterial.NONE
 var noise = FastNoiseLite.new()
 noise.seed = 1984
 noise.frequency = 0.042
 var h = Image.create_empty(256,256,false,Image.FORMAT_RF)
 var img = Image.create_empty(128,128,true,Image.FORMAT_RGBA8)
 for x in 256:
  for z in 256:
   var p = Vector2(x-128,z-128)
   var bank = smoothstep(0.0,28.0,max(-p.x-9,p.x-53,-p.y-84,p.y-17))
   var y = -2.0+bank*(16.0+noise.get_noise_2d(x,z)*24.0)
   y -= 28*smoothstep(103,125,p.length())
   h.set_pixel(x,z,Color(y,0,0))
   if x<128 and z<128:
    img.set_pixel(x,z,Color("3c4846").lerp(Color("87935d"),.5+noise.get_noise_2d(x*4,z*4)*.5))
 img.generate_mipmaps()
 var asset = Terrain3DTextureAsset.new()
 asset.albedo_texture = ImageTexture.create_from_image(img)
 terrain.assets.set_texture_asset(0,asset)
 terrain.data.import_images([h,null,null],Vector3(-128,0,-128),0,1)

func harbour():
 var data = JSON.parse_string(FileAccess.get_file_as_string("res://harbour.json"))
 var static_body = StaticBody3D.new()
 add_child(static_body)
 block(static_body,Vector3(10.6,2,99),Vector3(-.52,-1,-35))
 for x in [-5.47,4.52]:
  block(static_body,Vector3(.32,4,99),Vector3(x,1,-35))
 for z in [-83,14]:
  block(static_body,Vector3(11,4,.3),Vector3(0,1,z))
 for p in data.posts:
  block(static_body,Vector3(.37,3,.37),Vector3(p[0],1.5,p[1]))
 var sets = {}
 for a in data.objects:
  if not sets.has(a[0]): sets[a[0]]=[]
  sets[a[0]].append(a)
 for kind in sets:
  var holder = MultiMeshInstance3D.new()
  var mm = MultiMesh.new()
  mm.transform_format = MultiMesh.TRANSFORM_3D
  mm.use_colors = true
  var mat = paint(Color.WHITE,kind=="light")
  mat.vertex_color_use_as_albedo = true
  mm.mesh = BoxMesh.new()
  if kind in ["leaf","round"]:
   mm.mesh = SphereMesh.new()
   mm.mesh.radial_segments = 8 if kind=="leaf" else 16
   mm.mesh.rings = 4 if kind=="leaf" else 8
  if kind=="post":
   mm.mesh = CylinderMesh.new()
   mm.mesh.height=1
  mm.mesh.material=mat
  mm.instance_count = sets[kind].size()
  for i in mm.instance_count:
   var a=sets[kind][i]
   var b=Basis.from_euler(Vector3(a[8],a[9],a[10]),EULER_ORDER_XYZ)
   mm.set_instance_transform(i,Transform3D(b*Basis.from_scale(Vector3(a[5],a[6],a[7])),Vector3(a[2],a[3],a[4])))
   mm.set_instance_color(i,Color.hex((int(a[1])<<8)|255))
  holder.multimesh=mm
  add_child(holder)
 for a in data.signs:
  var label=Label3D.new()
  label.text=a[0]
  label.position=Vector3(a[1],a[2],a[3])
  label.rotation.y=PI/2
  label.font_size=82
  label.pixel_size=.007
  label.modulate=Color("ffd495")
  add_child(label)
 var water=paint(Color("494681"))
 water.metallic=.6
 water.roughness=.15
 box(self,Vector3(250,.3,260),Vector3(0,-.55,0),water)
 var deck=paint(Color("985746"))
 deck.roughness=.23
 for i in 32:
  box(self,Vector3(.324,.035,98),Vector3(4.53-.33*i,-.0175,-35),deck)

func stack():
 var timber=paint(Color("b5723e"))
 var frame=paint(Color("663124"))
 for row in 4:
  for col in 5:
   var c=RigidBody3D.new()
   c.position=Vector3((col-2)*.91,.46+row*.91,1)
   c.mass=3
   c.physics_material_override=PhysicsMaterial.new()
   c.physics_material_override.bounce=.21
   c.physics_material_override.friction=.62
   block(c,Vector3.ONE*.9,Vector3.ZERO)
   box(c,Vector3.ONE*.86,Vector3.ZERO,timber)
   for v in [-.38,.38]:
    box(c,Vector3(.102,.89,.896),Vector3(v,0,0),frame)
    box(c,Vector3(.89,.092,.895),Vector3(0,v,0),frame)
   box(c,Vector3(.09,1,.028),Vector3(0,0,.427),frame).rotation.z=.785
   add_child(c)
   crates.append(c)
   initial.append(c.position)

func blast():
 if cooldown>0: return
 var origin=player.position+Vector3(sin(angle),0,-cos(angle))*1.6+Vector3.UP*.65
 effect.position=origin
 effect.play()
 light.position=origin
 light.light_energy=24
 cooldown=.85
 for c in crates:
  var d=c.position-origin
  if d.length()<6:
   c.apply_central_impulse((d.normalized()+Vector3.UP*.66)*(6-d.length())*5.8)

func _ready():
 var env=Environment.new()
 env.background_mode=Environment.BG_SKY
 var sky=Sky.new()
 var gradient=ProceduralSkyMaterial.new()
 gradient.sky_top_color=Color("3d3288")
 gradient.sky_horizon_color=Color("ffad84")
 gradient.sky_curve=.3
 sky.sky_material=gradient
 env.sky=sky
 env.ambient_light_source=Environment.AMBIENT_SOURCE_COLOR
 env.ambient_light_color=Color("dfd5ff")
 env.ambient_light_energy=.55
 env.fog_enabled=true
 env.fog_light_color=Color("fcab93")
 env.fog_density=.006
 env.tonemap_mode=Environment.TONE_MAPPER_FILMIC
 env.glow_enabled=true
 var world=WorldEnvironment.new()
 world.environment=env
 add_child(world)
 var sun=DirectionalLight3D.new()
 sun.light_color=Color("ffd19f")
 sun.light_energy=2.3
 sun.rotation_degrees=Vector3(-19,166,0)
 sun.shadow_enabled=true
 add_child(sun)
 add_child(view)
 view.current=true
 view.fov=57
 add_child(player)
 player.position=Vector3(-.6,.1,8)
 var capsule=CollisionShape3D.new()
 capsule.shape=CapsuleShape3D.new()
 capsule.shape.radius=.34
 capsule.shape.height=1.84
 capsule.position.y=.92
 player.add_child(capsule)
 hero=load("res://Jayley-V8.glb").instantiate()
 player.add_child(hero)
 skel=hero.find_children("*","Skeleton3D",true,false)[0]
 hero.rotation.y=PI
 harbour()
 island()
 stack()
 effect.effect=load("res://fx/burst.efkefc")
 effect.autoplay=false
 effect.scale=Vector3.ONE*.52
 add_child(effect)
 light.light_color=Color("ff9b40")
 light.light_energy=0
 light.omni_range=9
 add_child(light)
 var help=Label.new()
 help.text="PORT CALDERHOOK     /     ZQSD   Marcher      •      Maj   Courir      •      E   Déflagration      •      R   Rejouer      •      Échap   Souris"
 help.position=Vector2(24,22)
 help.add_theme_constant_override("outline_size",6)
 add_child(help)
 if not test: Input.mouse_mode=Input.MOUSE_MODE_CAPTURED
 print("READY ",ProjectSettings.get_setting("physics/3d/physics_engine")," • ",terrain.data.get_region_count()," regions • ",skel.get_bone_count()," bones")

func _input(e):
 if e is InputEventMouseMotion and Input.mouse_mode==Input.MOUSE_MODE_CAPTURED:
  angle+=e.relative.x*.003
  pitch=clamp(pitch-e.relative.y*.002,-.64,.52)
 if e is InputEventMouseButton and e.pressed: Input.mouse_mode=Input.MOUSE_MODE_CAPTURED
 if e is InputEventKey and e.pressed and not e.echo:
  if e.keycode==KEY_ESCAPE: Input.mouse_mode=Input.MOUSE_MODE_VISIBLE
  if e.keycode==KEY_E: blast()
  if e.keycode==KEY_R: get_tree().reload_current_scene()

func _physics_process(dt):
 frames+=1
 var f=Vector3(sin(angle),0,-cos(angle))
 var axis=Vector2(int(Input.is_key_pressed(KEY_D))-int(Input.is_key_pressed(KEY_Q)),int(Input.is_key_pressed(KEY_Z))-int(Input.is_key_pressed(KEY_S)))
 if test:
  angle=0
  axis=Vector2.UP*-1 if frames<=137 else Vector2.ZERO
  if frames==144:
   print("PUSH ",pushed," position ",player.position)
   blast()
  if frames==225:
   var moved=0
   for i in crates.size():
    if crates[i].position.distance_to(initial[i])>.7: moved+=1
   print("MOVED ",moved)
   get_tree().quit(0 if pushed and moved>=10 and terrain.data.get_region_count()==4 and effect.effect!=null else 1)
 var move=(f*axis.y+f.cross(Vector3.UP)*axis.x).normalized()
 player.velocity=move*(5.6 if Input.is_key_pressed(KEY_SHIFT) else 3.2)+Vector3.UP*(player.velocity.y-16*dt)
 player.move_and_slide()
 for j in player.get_slide_collision_count():
  var c=player.get_slide_collision(j).get_collider()
  if c is RigidBody3D:
   c.apply_central_impulse(move*1.35)
   pushed=true
 if move.length()>.1:
  hero.rotation.y=atan2(move.x,move.z)
  phase+=dt*10
 for side in ["L","R"]:
  var swing=sin(phase)*move.length()*(1 if side=="L" else -1)
  for part in ["Cuisse","Bras"]:
   var i=skel.find_bone(part+"."+side)
   if i>=0:
    skel.set_bone_pose_rotation(i,skel.get_bone_rest(i).basis.get_rotation_quaternion()*Quaternion(Vector3.RIGHT,swing*(.46 if part=="Cuisse" else -.36)))
 view.position=player.position-f*3.9+Vector3.UP*1.65
 view.look_at(player.position+Vector3.UP*(1.44+pitch*5)+f*2.7)
 cooldown=max(0,cooldown-dt)
 light.light_energy*=exp(-dt*11)
