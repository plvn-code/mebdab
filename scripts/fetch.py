"""Download IG + old-site media straight into lean WebP staging (research/stage). Raw bytes are never kept."""
import json, io, os, re, sys, urllib.request, concurrent.futures as cf
from PIL import Image, ImageOps
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
R = os.path.join(ROOT, 'research'); S = os.path.join(R, 'stage')
SKIP = {'DgP5Ls2CLcM', 'Df6uBaQNl7R', 'DgPFZ6Coaor'}  # posts of other accounts caught while scrolling
UA = {'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131 Safari/537.36'}

def get(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
        return r.read()

def to_webp(url, out, edge=2000):
    if os.path.exists(out): return out
    im = ImageOps.exif_transpose(Image.open(io.BytesIO(get(url)))).convert('RGB')
    im.thumbnail((edge, edge), Image.LANCZOS)
    os.makedirs(os.path.dirname(out), exist_ok=True)
    im.save(out, 'WEBP', quality=84, method=6)
    return out

jobs = []
ig = json.load(open(os.path.join(R, 'ig.json')))
for p in ig['posts']:
    if p['code'] in SKIP or p['product'] == 'carousel_item': continue
    for i, m in enumerate(p['imgs']):
        if m.get('img'): jobs.append((m['img'], os.path.join(S, 'ig', f"{p['code']}_{i}.webp")))
        if m.get('video') and p['product'] == 'clips':
            jobs.append((m['video'], os.path.join(S, 'video', f"{p['code']}.mp4")))
site = json.load(open(os.path.join(R, 'site_imgs.json')))
for u in site:
    jobs.append((u, os.path.join(S, 'site', re.sub(r'\.(jpe?g|png)$', '.webp', os.path.basename(u), flags=re.I))))
for k, proj in enumerate(json.load(open(os.path.join(R, 'viz3d.json')))):
    for i, u in enumerate(proj['imgs']):
        jobs.append((u, os.path.join(S, 'viz', f"v{k:02d}_{i}.webp")))

def run(job):
    url, out = job
    try:
        if out.endswith('.mp4'):
            if not os.path.exists(out):
                os.makedirs(os.path.dirname(out), exist_ok=True); open(out, 'wb').write(get(url))
        else:
            to_webp(url, out, 1600 if '/viz/' in out else 2000)
        return None
    except Exception as e:
        return f'{out}: {e}'

with cf.ThreadPoolExecutor(8) as ex:
    errs = [e for e in ex.map(run, jobs) if e]
print(len(jobs), 'jobs,', len(errs), 'errors'); print('\n'.join(errs[:20]))
