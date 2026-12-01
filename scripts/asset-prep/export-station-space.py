"""Export the Shinjuku station (Metro) Blender rebuild as a compact projection-mapping scene for the home reel.

blender -b <KSY23_h31_Metro_blender_v8.blend> --python scripts/asset-prep/export-station-space.py -- \
    --plate public/media/works/shinjuku-final.jpg --output public/assets/station-space-data.js

Writes window.STATION_SPACE: the render camera as exact matrices (world + calc_matrix_camera projection at
2160x1434, so lens shift and camera scale match the still), and the visible geometry in Three.js Y-up as
quantized Int16 positions, Uint8 fallback colors and Uint16 index chunks (base64), so the page also works
from file://. Fallback color = the final still sampled where the render camera sees the vertex, else the
object's mean visible color, darkened.
"""
import base64
import json
import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Matrix, Vector

argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
def arg(name, default):
    return type(default)(argv[argv.index(name) + 1]) if name in argv else default

PLATE = arg('--plate', '')
OUTPUT = Path(arg('--output', 'public/assets/station-space-data.js'))
WIDTH, HEIGHT = arg('--width', 2160), arg('--height', 1434)   # the still's size; other spaces pass their own
GLOBAL = arg('--global', 'STATION_SPACE')
# Meshes left out (volume boxes, light blockers, alpha-card flames), and "name:ratio" decimation for heavy ones
# ("*:ratio" = every other mesh above --decimate_min triangles).
EXCLUDE = [n for n in arg('--exclude', '').split(',') if n]
DECIMATE = dict(item.split(':') for item in arg('--decimate', '').split(',') if item)
DECIMATE_MIN = arg('--decimate_min', 6000)
MARGIN = arg('--margin', 1.35)        # keep triangles that reach this far outside the frame (NDC)
FAR = arg('--far', 150.0)
# Dolly path: the render camera moved forward along its own -Z by these depths (metres); geometry is kept
# if any camera on the path can see it, so the deep end of the move has surfaces to land on.
PATH = [float(x) for x in arg('--path', '0').split(',')]
SCENE_TO_WEB = Matrix(((1, 0, 0, 0), (0, 0, 1, 0), (0, -1, 0, 0), (0, 0, 0, 1)))

scene = bpy.context.scene
cam = scene.camera
# Heavy gravel displacement is not worth shipping: flatten it to the base plane.
for obj in scene.objects:
    for mod in getattr(obj, 'modifiers', []):
        if mod.type == 'DISPLACE':
            mod.show_viewport = False
        if mod.type == 'SUBSURF':
            mod.levels = 0
for obj in scene.objects:
    if obj.type != 'MESH':
        continue
    if obj.name in EXCLUDE:
        obj.hide_render = True; obj.hide_viewport = True
        continue
    ratio = DECIMATE.get(obj.name) or (DECIMATE.get('*') if len(obj.data.polygons) * 2 > DECIMATE_MIN else None)
    if ratio:
        mod = obj.modifiers.new('web_decimate', 'DECIMATE'); mod.ratio = float(ratio)
depsgraph = bpy.context.evaluated_depsgraph_get()
proj = cam.calc_matrix_camera(depsgraph, x=WIDTH, y=HEIGHT, scale_x=1, scale_y=1)
viewproj = proj @ cam.matrix_world.inverted()
cam_pos = cam.matrix_world.translation.copy()
cam_np = np.array(cam_pos)
fwd_np = np.array((cam.matrix_world.to_3x3() @ Vector((0, 0, -1))).normalized())
path_view = {}
for d in PATH:
    m = cam.matrix_world.copy(); m.translation = cam_pos + Vector(fwd_np) * d
    path_view[d] = m.inverted()

plate = bpy.data.images.load(PLATE)
pw, ph = plate.size
pix = np.empty(pw * ph * 4, np.float32)
plate.pixels.foreach_get(pix)
pix = pix.reshape(ph, pw, 4)[:, :, :3]   # 8-bit image: display (sRGB) values, rows bottom-up

chunks = []
cur = {'p': [], 'c': [], 'i': []}
stats = {'objects': 0, 'tris': 0, 'verts': 0, 'visible_verts': 0}

def flush():
    global cur
    if cur['i']:
        chunks.append(cur)
    cur = {'p': [], 'c': [], 'i': []}

to_web = np.array(SCENE_TO_WEB.to_3x3())
objects = [o for o in scene.objects if o.type == 'MESH' and not o.hide_render and o.visible_get()]
for obj in objects:
    ev = obj.evaluated_get(depsgraph)
    mesh = ev.to_mesh()
    mesh.calc_loop_triangles()
    co = np.empty(len(mesh.vertices) * 3, np.float32)
    mesh.vertices.foreach_get('co', co)
    co = co.reshape(-1, 3)
    world = (np.c_[co, np.ones(len(co))] @ np.array(obj.matrix_world).T)[:, :3]
    clip = np.c_[world, np.ones(len(world))] @ np.array(viewproj).T
    w = clip[:, 3]
    ndc = clip[:, :2] / np.where(np.abs(w) < 1e-6, 1e-6, w)[:, None]
    inside = np.zeros(len(world), bool)
    for d in PATH:
        pc = cam_np + fwd_np * d
        vp = np.array(proj @ path_view[d])
        cl = np.c_[world, np.ones(len(world))] @ vp.T
        ww = cl[:, 3]
        nd = cl[:, :2] / np.where(np.abs(ww) < 1e-6, 1e-6, ww)[:, None]
        inside |= (ww > 0.05) & (np.abs(nd[:, 0]) < MARGIN) & (np.abs(nd[:, 1]) < MARGIN) & (np.linalg.norm(world - pc, axis=1) < FAR)
    tris = np.empty(len(mesh.loop_triangles) * 3, np.int32)
    mesh.loop_triangles.foreach_get('vertices', tris)
    tris = tris.reshape(-1, 3)
    keep = inside[tris].any(axis=1)
    if keep.any():
        a, b, c = world[tris[:, 0]], world[tris[:, 1]], world[tris[:, 2]]
        n = np.cross(b - a, c - a)
        best = np.full(len(tris), -2.0)
        for d in PATH:
            to_cam = cam_np + fwd_np * d - (a + b + c) / 3
            best = np.maximum(best, (n * to_cam).sum(1) / (np.linalg.norm(n, axis=1) * np.linalg.norm(to_cam, axis=1) + 1e-9))
        keep &= best > -0.15   # faces turned away from the render camera stay hidden within the small motion range
    tris = tris[keep]
    if not len(tris):
        ev.to_mesh_clear(); continue
    used = np.unique(tris)
    colors = np.zeros((len(used), 3), np.float32)
    vis = np.zeros(len(used), bool)
    for k, vi in enumerate(used):
        if not inside[vi] or abs(ndc[vi, 0]) > 1 or abs(ndc[vi, 1]) > 1:
            continue
        p = Vector(world[vi]); d = p - cam_pos; L = d.length
        hit, loc, *_ = scene.ray_cast(depsgraph, cam_pos, d.normalized(), distance=L + 0.05)
        if hit and (loc - cam_pos).length > L - max(0.03, L * 0.004):
            x = min(pw - 1, max(0, int((ndc[vi, 0] * .5 + .5) * pw)))
            y = min(ph - 1, max(0, int((ndc[vi, 1] * .5 + .5) * ph)))
            colors[k] = pix[y, x]; vis[k] = True
    mean = colors[vis].mean(0) * 0.7 if vis.any() else np.array([0.10, 0.13, 0.13], np.float32)
    colors[~vis] = mean
    stats['visible_verts'] += int(vis.sum())
    remap = {int(v): i for i, v in enumerate(used)}
    wweb = world @ to_web.T
    local = {}
    for tri in tris:
        if len(cur['p']) // 3 + 3 > 65000:
            flush(); local = {}
        for v in tri:
            v = int(v)
            if v not in local:
                local[v] = len(cur['p']) // 3
                cur['p'].extend(wweb[v].tolist())
                cur['c'].extend(colors[remap[v]].tolist())
            cur['i'].append(local[v])
    stats['objects'] += 1; stats['tris'] += int(len(tris)); stats['verts'] += int(len(used))
    ev.to_mesh_clear()
flush()

allp = np.concatenate([np.array(ch['p'], np.float32).reshape(-1, 3) for ch in chunks])
lo, hi = allp.min(0), allp.max(0)
span = np.maximum(hi - lo, 1e-6)
def b64(arr):
    return base64.b64encode(arr.tobytes()).decode('ascii')
out_chunks = []
for ch in chunks:
    p = np.array(ch['p'], np.float32).reshape(-1, 3)
    q = np.round((p - lo) / span * 65535 - 32768).clip(-32768, 32767).astype('<i2')
    col = (np.clip(np.array(ch['c'], np.float32), 0, 1) * 255 + .5).astype(np.uint8)
    out_chunks.append({'v': b64(q), 'c': b64(col), 'i': b64(np.array(ch['i'], '<u2'))})

def rows(m):
    return [round(m[r][c], 7) for r in range(4) for c in range(4)]
data = {
    'camera': {'world': rows(SCENE_TO_WEB @ cam.matrix_world), 'projection': rows(proj), 'width': WIDTH, 'height': HEIGHT},
    'bounds': {'min': [round(float(x), 5) for x in lo], 'max': [round(float(x), 5) for x in hi]},
    'chunks': out_chunks,
    'stats': stats,
}
OUTPUT.parent.mkdir(parents=True, exist_ok=True)
OUTPUT.write_text('window.%s = ' % GLOBAL + json.dumps(data, separators=(',', ':')) + ';\n', encoding='utf-8')
print(GLOBAL, json.dumps({**stats, 'chunks': len(out_chunks), 'bytes': OUTPUT.stat().st_size}))
