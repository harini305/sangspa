"""Builds src/data/menus.json from docs/source-audit/data/site-content.json (verbatim menus).
Run: python -I scripts/build_menus.py"""
import json, os, re

ROOT = os.getcwd()
SRC = json.load(open(os.path.join(ROOT, 'docs', 'source-audit', 'data', 'site-content.json'), encoding='utf-8'))
IMAGES = json.load(open(os.path.join(ROOT, 'src', 'data', 'images.json'), encoding='utf-8'))
FROM = {os.path.basename(v['from']).lower(): k for k, v in IMAGES.items() if 'from' in v}
# WordPress "-e<timestamp>" crops were skipped in the asset build: use the unedited original.
ALIAS = {'sang-spa-tropical-menu-salinan-eat-pray-love-spa-package-e1771827874161.jpg': 'trop-menu-salinan-eat-pray-love-spa-package'}

def slugify(s):
    return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')

def img(url):
    if not url:
        return None
    base = os.path.basename(url).lower()
    return ALIAS.get(base) or FROM.get(base)

def minutes(label):
    m = re.match(r'^([\d.]+)\s*(min|mins|hours?|days?)$', (label or '').strip(), re.I)
    if not m:
        return None
    n, u = float(m.group(1)), m.group(2).lower()
    return int(n * 60) if u.startswith('hour') else int(n) if u.startswith('min') else None

def duration_label(label):
    l = (label or '').strip()
    return re.sub(r'\b(MIN|HOURS?|DAYS?)\b', lambda m: m.group(1).lower(), l).replace('hour', 'hour').replace(' min', ' min')

out = {}
for key, branch in SRC['branches'].items():
    cats = []
    for c in branch['menu']:
        items = []
        for it in c['items']:
            steps = []
            for inc in it['includes']:
                m = re.match(r'^(.*?)\s+(\d+)\s*mins?$', inc.strip(), re.I)
                steps.append({'label': m.group(1) if m else inc.strip(), 'min': int(m.group(2)) if m else None})
            total = minutes(it['duration'])
            items.append({
                'id': slugify(it['name']),
                'name': it['name'],
                'duration': duration_label(it['duration']),
                'totalMin': total,
                'price': it['price'],
                'image': img(it['image']),
                'steps': steps,
                'extra': it.get('extra', []),
            })
        name = c['category'].replace('Effortless Relation,', 'Effortless Relaxation,')
        cats.append({'id': slugify(name), 'name': name, 'items': items})
    out['ubud' if 'ubud' in key else 'tropical'] = {
        'note': '*Price is subject to 17.5% government tax and service',
        'intro': 'Relevant packages can be combined to create a longer, well-balanced session.',
        'categories': cats,
    }

json.dump(out, open(os.path.join(ROOT, 'src', 'data', 'menus.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
for b, v in out.items():
    print(b, sum(len(c['items']) for c in v['categories']), 'items')
    for c in v['categories']:
        for it in c['items']:
            s = sum(x['min'] or 0 for x in it['steps'])
            flag = '' if (it['totalMin'] is None or s in (0, it['totalMin'])) else f'  <-- steps {s} != {it["totalMin"]}'
            print(f"   {c['name'][:22]:22} {it['name'][:34]:34} {it['duration']:9} {it['price']:20} img={it['image'] or '-':45}{flag}")
