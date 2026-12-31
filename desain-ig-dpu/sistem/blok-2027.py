"""Adegan 3D "Bangun 2027" (Blender/bpy): balok beton 2-0-2, balok 7 dipasang crane, balok 6 dilepas. Seluruhnya model sendiri.
Pakai: python blok-2027.py <font.ttf> <keluaran.png> <feed|story> [skala=1.5] [sampel=128]   (butuh: pip install bpy)"""
import bpy, bmesh, sys, math, random
from mathutils import Vector
FONT, OUT, FMT = sys.argv[1:4]; SK = float(sys.argv[4]) if len(sys.argv) > 4 else 1.5; SPL = int(sys.argv[5]) if len(sys.argv) > 5 else 128
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; C = bpy.context; random.seed(4)
def lin(h): return tuple((lambda c: c/12.92 if c <= .04045 else ((c+.055)/1.055)**2.4)(int(h[i:i+2], 16)/255) for i in (0, 2, 4))+(1,)
def bahan(n, warna, kasar=.5, logam=0, beton=0, var=.12, sk=6, lapis=0):
    m = bpy.data.materials.new(n); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links; b = N['Principled BSDF']
    b.inputs['Base Color'].default_value = lin(warna); b.inputs['Roughness'].default_value = kasar; b.inputs['Metallic'].default_value = logam; b.inputs['Coat Weight'].default_value = lapis
    if beton:
        co = N.new('ShaderNodeTexCoord'); a = N.new('ShaderNodeTexNoise'); a.inputs['Scale'].default_value = sk*.45; a.inputs['Detail'].default_value = 12; a.inputs['Roughness'].default_value = .65
        r = N.new('ShaderNodeValToRGB'); c = lin(warna); r.color_ramp.elements[0].position = .3; r.color_ramp.elements[1].position = .72
        r.color_ramp.elements[0].color = tuple(v*(1-var*1.6) for v in c[:3])+(1,); r.color_ramp.elements[1].color = tuple(min(1, v*(1+var)) for v in c[:3])+(1,)
        f = N.new('ShaderNodeTexNoise'); f.inputs['Scale'].default_value = sk*14; f.inputs['Detail'].default_value = 6
        v = N.new('ShaderNodeTexVoronoi'); v.inputs['Scale'].default_value = sk*2.1; p = N.new('ShaderNodeMapRange'); p.inputs['From Min'].default_value = .05; p.inputs['From Max'].default_value = .13
        tb = N.new('ShaderNodeMath'); tb.operation = 'MULTIPLY_ADD'; tb.inputs[1].default_value = .35
        bp = N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = beton; bp.inputs['Distance'].default_value = .02
        for t in (a, f, v): L.new(co.outputs['Object'], t.inputs['Vector'])
        L.new(a.outputs['Fac'], r.inputs['Fac']); L.new(r.outputs['Color'], b.inputs['Base Color']); L.new(v.outputs['Distance'], p.inputs['Value'])
        L.new(f.outputs['Fac'], tb.inputs[0]); L.new(p.outputs['Result'], tb.inputs[2]); L.new(tb.outputs[0], bp.inputs['Height']); L.new(bp.outputs['Normal'], b.inputs['Normal'])
    return m
BETON = bahan('beton', 'BDC0C1', .88, beton=.8, var=.13); KUNING = bahan('kuning', 'F2B21B', .42, beton=.16, var=.05, lapis=.25); ASPAL = bahan('aspal', '3A4048', .9, beton=.8, sk=9)
NAVY = bahan('navy', '12345B', .45); PUTIH = bahan('putih', 'F4F5F6', .4, lapis=.3); ABU = bahan('abu', 'AEB6BF', .6); LATAR = bahan('latar', '1558A4', .8); JALAN = bahan('jalan', '3B424B', .92, beton=.5, sk=5)
ORANYE = bahan('oranye', 'F26A1B', .4, lapis=.3); BAJA = bahan('baja', '8E969E', .3, 1); KARAT = bahan('karat', '7A5A47', .55, .7); HITAM = bahan('hitam', '20252B', .5)
def beri(o, m): o.data.materials.clear(); o.data.materials.append(m); return o
def halus(o, w=.03, seg=5):
    b = o.modifiers.new('b', 'BEVEL'); b.width = w; b.segments = seg; b.limit_method = 'ANGLE'; b.harden_normals = False
    for p in o.data.polygons: p.use_smooth = True
    return o
def kubus(l, s, m, w=.03): bpy.ops.mesh.primitive_cube_add(size=1, location=l); o = C.object; o.scale = s; bpy.ops.object.transform_apply(location=False, rotation=False); return beri(halus(o, w), m)
def tabung(a, b, r, m, v=24):
    a, b = Vector(a), Vector(b); d = b-a; bpy.ops.mesh.primitive_cylinder_add(vertices=v, radius=r, depth=d.length, location=(a+b)/2); o = C.object; o.rotation_euler = d.to_track_quat('Z', 'Y').to_euler()
    for p in o.data.polygons: p.use_smooth = len(p.vertices) == 4
    return beri(o, m)
def putar(prof, m, l=(0, 0, 0), n=96):
    vs, fs = [], []
    for i in range(n):
        t = 2*math.pi*i/n; vs += [(r*math.cos(t), r*math.sin(t), z) for r, z in prof]
    k = len(prof)
    for i in range(n):
        for j in range(k-1): a, b = i*k+j, ((i+1) % n)*k+j; fs.append((a, b, b+1, a+1))
    me = bpy.data.meshes.new('p'); me.from_pydata(vs, [], fs); o = bpy.data.objects.new('p', me); sc.collection.objects.link(o); o.location = l
    for p in me.polygons: p.use_smooth = True
    return beri(o, m)
FN = bpy.data.fonts.load(FONT)
def angka(t, dalam):
    c = bpy.data.curves.new('t', 'FONT'); c.body = t; c.font = FN; c.size = 1.04; c.extrude = dalam/2; c.align_x = 'CENTER'; c.resolution_u = 24; o = bpy.data.objects.new('t', c); sc.collection.objects.link(o)
    C.view_layer.update(); me = bpy.data.meshes.new_from_object(o.evaluated_get(C.evaluated_depsgraph_get())); bpy.data.objects.remove(o); q = bpy.data.objects.new('a', me); sc.collection.objects.link(q)
    xs = [v.co.x for v in me.vertices]; ys = [v.co.y for v in me.vertices]; cx, cy = (min(xs)+max(xs))/2, (min(ys)+max(ys))/2
    for v in me.vertices: v.co = Vector((v.co.x-cx, -v.co.z, v.co.y-cy))
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-4); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); [bmesh.ops.reverse_faces(bm, faces=bm.faces) for _ in (1,) if bm.calc_volume(signed=True) < 0]; bm.to_mesh(me); bm.free(); return q
def balok(t, m, md, l, rot=(0, 0, 0)):
    k = kubus((0, 0, 0), (1, 1, 1), m, .035)
    if t == '6': i = beri(angka(t, .03), md); i.location.y = -.505; i.parent = k; k.location = l; k.rotation_euler = rot; return k      # angka timbul
    a = angka(t, .16); a.location.y = -.5; C.view_layer.update()
    b = k.modifiers.new('x', 'BOOLEAN'); b.operation = 'DIFFERENCE'; b.object = a; b.solver = 'EXACT'; a.hide_render = True; wn = k.modifiers.new('n', 'WEIGHTED_NORMAL'); wn.weight = 100; wn.keep_sharp = True
    i = beri(angka(t, .04), md); i.location.y = -.5+.045; i.parent = k; a.parent = k; k.location = l; k.rotation_euler = rot; return k
J = 1.09; X = [-1.5*J, -.5*J, .5*J, 1.5*J]
for x, t, r in zip(X, '202', (.02, -.015, .01)): balok(t, BETON, NAVY, (x, 0, .5), (0, 0, r))
Z7 = .5+.46; balok('7', KUNING, NAVY, (X[3], 0, Z7), (0, math.radians(-3), math.radians(-5)))
b6 = balok('6', ASPAL, ABU, (1.60, -2.25, .43), (math.radians(0), math.radians(13), math.radians(-16))); b6.scale = (.72,)*3
# crane: pengait dan sling
hx, hz = X[3]+.02, Z7+1.55; atas = [(X[3]+a, b, Z7+.5+(.02 if a > 0 else -.02)) for a in (-.36, .36) for b in (-.3, .3)]
for p in atas:
    bpy.ops.mesh.primitive_torus_add(location=(p[0], p[1], p[2]+.05), major_radius=.055, minor_radius=.016, rotation=(math.pi/2, 0, 0)); beri(C.object, BAJA)
    tabung((p[0], p[1], p[2]+.1), (hx, 0, hz-.2), .014, BAJA, 12)
bpy.ops.mesh.primitive_torus_add(location=(hx, 0, hz-.13), major_radius=.1, minor_radius=.03, rotation=(math.pi/2, 0, 0)); beri(C.object, BAJA)
tabung((hx, 0, hz-.05), (hx, 0, hz+.1), .04, BAJA); kubus((hx, 0, hz+.3), (.34, .2, .44), KUNING, .05)
for q in (-.11, .11): kubus((hx+q, -.102, hz+.3), (.05, .012, .36), HITAM, .004)
for q in (-.08, .08): tabung((hx+q, 0, hz+.5), (hx+q, 0, hz+14), .013, HITAM, 12)
# helm proyek di atas balok 0
def helm(l, rz, s):
    e = bpy.data.objects.new('h', None); sc.collection.objects.link(e); pr = [(.36*math.cos(t), .30*math.sin(t)**.92) for t in [i*math.pi/2/28 for i in range(29)]]
    d = putar([(.355, -.012)]+pr, PUTIH); d.scale = (1, 1.16, 1); br = putar([(.33, 0), (.352, -.004), (.415, -.022), (.425, -.034), (.41, -.036), (.34, -.016)], PUTIH); br.scale = (1, 1.2, 1); br.location.y = -.035
    o = [d, br]
    for q in (-.1, 0, .1):
        me = bpy.data.curves.new('r', 'CURVE'); me.dimensions = '3D'; me.bevel_depth = .022 if q else .03; me.bevel_resolution = 6; sp = me.splines.new('POLY'); n = 30; sp.points.add(n)
        for i in range(n+1): t = math.radians(18+144*i/n); w = math.sqrt(max(0, 1-(q/.36)**2)); sp.points[i].co = (q, .36*1.16*w*math.cos(t), .30*w*math.sin(t)-.004, 1)
        r = bpy.data.objects.new('r', me); sc.collection.objects.link(r); beri(r, PUTIH); o.append(r)
    for i in o: i.parent = e
    e.location = l; e.rotation_euler = (0, 0, rz); e.scale = (s,)*3
helm((X[1]+.02, -.02, 1.04), math.radians(-32), 1.02)
def kerucut(l, s, rot=(0, 0, 0)):
    e = bpy.data.objects.new('k', None); sc.collection.objects.link(e); R = lambda z: .2-.165*z/.72
    o = [kubus((0, 0, .02), (.5, .5, .04), ORANYE, .02)]
    for a, b, m in ((.04, .24, ORANYE), (.24, .38, PUTIH), (.38, .50, ORANYE), (.50, .60, PUTIH), (.60, .72, ORANYE)): o.append(putar([(R(a), a), (R(b), b)]+([(0, b)] if b == .72 else []), m))
    for i in o: i.parent = e
    e.location = l; e.scale = (s,)*3; e.rotation_euler = rot
kerucut((-2.12, -1.05, 0), .98, (0, 0, .3))
# besi tulangan
for i, (a, b) in enumerate(((0, 0), (.085, 0), (.17, 0), (.043, .072), (.128, .072))):
    p, q = Vector((-1.55+random.uniform(-.05, .05), -1.02-a, .045+b)), Vector((-.12+random.uniform(-.08, .08), -1.28-a, .045+b)); tabung(p, q, .036, KARAT, 16); d = (q-p)
    for j in range(1, 34):
        bpy.ops.mesh.primitive_torus_add(location=p+d*j/34, major_radius=.037, minor_radius=.006, major_segments=16, minor_segments=6); C.object.rotation_euler = (d.to_track_quat('Z', 'Y').to_matrix() @ __import__('mathutils').Euler((.5, 0, 0)).to_matrix()).to_euler(); beri(C.object, KARAT)
# jalan melengkung di depan
def lajur(f, lebar, z, m, a=0, b=1, n=160):
    vs, fs = [], []
    for i in range(n+1):
        t = a+(b-a)*i/n; p = f(t); q = f(t+.001); d = (q-p).normalized(); s = Vector((-d.y, d.x, 0)); o1, o2 = lebar; vs += [p+s*o1+Vector((0, 0, z)), p+s*o2+Vector((0, 0, z))]
        if i: k = 2*i; fs.append((k-2, k-1, k+1, k))
    me = bpy.data.meshes.new('l'); me.from_pydata(vs, [], fs); o = bpy.data.objects.new('l', me); sc.collection.objects.link(o); return beri(o, m)
g = lambda t: Vector((-6+12*t, {'feed': -3.7, 'story': -5.3}[FMT]+.34*math.tanh((t-.52)*5.2)+.2*t, 0))
lajur(g, (-.42, .42), .012, JALAN)
for o in (-.375, .35): lajur(g, (o, o+.03), .016, PUTIH)
for i in range(26): lajur(g, (-.014, .014), .016, PUTIH, i/26, i/26+.021, 8)
# latar tanpa sudut
P = [(-30, 0), (3.2, 0)]+[(3.2+3*math.sin(t), 3-3*math.cos(t)) for t in [i*math.pi/2/24 for i in range(1, 25)]]+[(6.2, 40)]
me = bpy.data.meshes.new('w'); me.from_pydata([(x, y, z) for y, z in P for x in (-40, 40)], [], [(2*i, 2*i+1, 2*i+3, 2*i+2) for i in range(len(P)-1)]); o = bpy.data.objects.new('w', me); sc.collection.objects.link(o); beri(o, LATAR)
for p in me.polygons: p.use_smooth = True
# cahaya
def lampu(l, arah, e, s, w): d = bpy.data.lights.new('a', 'AREA'); d.energy = e; d.size = s; d.color = w; o = bpy.data.objects.new('a', d); sc.collection.objects.link(o); o.location = l; o.rotation_euler = (Vector(arah)-Vector(l)).to_track_quat('-Z', 'Y').to_euler()
lampu((-5, -6, 8), (0, 0, .4), 1150, 2.2, (1, .95, .87)); lampu((6, -7, 4), (0, 0, .5), 260, 6, (.82, .9, 1)); lampu((0, 1.5, 9), (0, 3, 2), 420, 6, (.9, .95, 1))
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.75, .86, 1, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .42
# kamera: skala mendatar sama untuk kedua format, posisi tegak diatur dengan shift
H = {'feed': 1350, 'story': 1920}[FMT]; TY = {'feed': 672, 'story': 1085}[FMT]; cd = bpy.data.cameras.new('c'); cam = bpy.data.objects.new('c', cd); sc.collection.objects.link(cam); sc.camera = cam
T = Vector((.0, 0, .5)); pit = math.radians(21); jr = 17; cam.location = T+Vector((-.9, -jr*math.cos(pit), jr*math.sin(pit))); cam.rotation_euler = (T-cam.location).to_track_quat('-Z', 'Y').to_euler()
cd.sensor_fit = 'HORIZONTAL'; cd.sensor_width = 36; cd.lens = 36*jr/5.35; cd.shift_y = (TY-H/2)/1080
r = sc.render; r.engine = 'CYCLES'; r.resolution_x = round(1080*SK); r.resolution_y = round(H*SK); r.filepath = OUT; r.image_settings.file_format = 'PNG'
sc.cycles.device = 'CPU'; sc.cycles.samples = SPL; sc.cycles.use_denoising = True; sc.cycles.use_adaptive_sampling = True; sc.cycles.adaptive_threshold = .04; sc.view_settings.view_transform = 'Standard'; sc.view_settings.look = 'None'
bpy.ops.render.render(write_still=True)
