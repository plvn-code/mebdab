"""projects.py + research/stage → public/img, public/video, src/data/{projects,media}.json"""
import base64, io, json, os, shutil, sys
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
from projects import PROJECTS, EXTRA, VIDEOS
STAGE = os.path.join(ROOT, 'research', 'stage'); PUB = os.path.join(ROOT, 'public')

def src_path(ref):
    kind, name = ref.split(':', 1)
    return os.path.join(STAGE, kind, name + '.webp')

def emit(ref, out_rel, edge=2000):
    out = os.path.join(PUB, out_rel)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    src = src_path(ref)
    if os.path.exists(src):
        im = Image.open(src).convert('RGB')
        im.thumbnail((edge, edge), Image.LANCZOS)
        im.save(out, 'WEBP', quality=80, method=6)
    im = Image.open(out).convert('RGB')  # falls back to the already-built file once raw stage is deleted
    t = im.copy(); t.thumbnail((16, 16))
    b = io.BytesIO(); t.save(b, 'WEBP', quality=40)
    return {"src": "/" + out_rel, "w": im.width, "h": im.height, "blur": "data:image/webp;base64," + base64.b64encode(b.getvalue()).decode()}

projects = []
for p in PROJECTS:
    imgs = [emit(r, f"img/r/{p['slug']}/{i}.webp") for i, r in enumerate(p['imgs'])]
    q = {k: v for k, v in p.items() if k != 'imgs'}
    q['imgs'] = imgs
    if p.get('video'):
        q['video'] = f"/video/{p['video']}.mp4"
    projects.append(q)
media = {k: [emit(r, f"img/x/{k}-{i}.webp") for i, r in enumerate(v)] for k, v in EXTRA.items()}
os.makedirs(os.path.join(PUB, 'video'), exist_ok=True)
for v in VIDEOS:
    s = os.path.join(STAGE, 'video', v + '.mp4')
    if os.path.exists(s): shutil.copyfile(s, os.path.join(PUB, 'video', v + '.mp4'))
json.dump(projects, open(os.path.join(ROOT, 'src/data/projects.json'), 'w'), ensure_ascii=False, indent=1)
json.dump(media, open(os.path.join(ROOT, 'src/data/media.json'), 'w'), ensure_ascii=False, indent=1)
print(len(projects), 'projects', sum(len(p['imgs']) for p in projects), 'imgs')
