"""Builds src/data/articles.json from the saved source HTML (verbatim text, no rewriting).
Run: python -I scripts/build_content.py  (from the project root)"""
import json, os, re, sys
from bs4 import BeautifulSoup, NavigableString, Tag

ROOT = os.getcwd()
RAW = os.path.join(ROOT, 'docs', 'source-audit', 'raw-html')
IMAGES = json.load(open(os.path.join(ROOT, 'src', 'data', 'images.json'), encoding='utf-8'))
FROM_TO_SLUG = {os.path.basename(v['from']).lower(): k for k, v in IMAGES.items() if 'from' in v}

POSTS = [
    ('why-ubud-is-the-perfect-place-for-a-spa-and-wellness-experience-in-bali', 'blog-whatsapp-image-2026-04-08-at-14-44-08'),
    ('what-makes-traditional-balinese-massage-in-ubud-so-unique', 'blog-balinesse-couple-cleansing'),
    ('best-balinese-massage-in-ubud-what-makes-it-truly-authentic', 'blog-balinesse-body-renewal'),
    ('the-benefits-of-balinese-massage-why-its-more-than-just-relaxation-2', 'blog-sound-chakra-crystal-healing'),
    ('how-spa-and-relaxation-can-support-better-sleep-quality-naturally', 'trop-menu-dsc05914'),
]
INTERNAL = {
    '/sang-spa-ubud/': '/sang-spa-ubud', '/sang-spa-tropical/': '/sang-spa-tropical', '/healing-retreat/': '/healing-retreat',
    '/about-us/': '/about-us', '/': '/',
}

def clean(t):
    return re.sub(r'\s+', ' ', t).strip()

def img_slug(src):
    base = os.path.basename(src.split('?')[0]).lower()
    base = re.sub(r'-\d{2,4}x\d{2,4}(\.\w+)$', r'\1', base)
    return FROM_TO_SLUG.get(base)

def inline(el):
    """Text with internal links kept as [text](route); external links become plain text."""
    out = []
    for c in el.children:
        if isinstance(c, NavigableString):
            out.append(str(c))
        elif isinstance(c, Tag):
            if c.name == 'a' and c.get('href'):
                href = c['href'].replace('https://sangspa.com', '')
                route = INTERNAL.get(href if href.endswith('/') else href + '/')
                txt = clean(c.get_text(' '))
                out.append(f'[{txt}]({route})' if route else txt)
            elif c.name == 'br':
                out.append(' ')
            else:
                out.append(inline(c))
    return ''.join(out)

articles = []
for slug, cover in POSTS:
    s = BeautifulSoup(open(os.path.join(RAW, slug + '.html'), encoding='utf-8').read(), 'lxml')
    title = clean(s.find('h1').get_text(' '))
    body = s.select_one('.spa-content') or s.select_one('.entry-content')
    meta_txt = clean(s.find('main').get_text(' '))
    date = re.search(r'(January|February|March|April|May|June|July|August|September|October|November|December) \d{1,2}, \d{4}', meta_txt)
    read = re.search(r'(\d+) Min Read', meta_txt)
    desc = s.find('meta', attrs={'name': 'description'})
    blocks = []
    seen_imgs = set()
    for el in body.find_all(['p', 'h2', 'h3', 'h4', 'ul', 'ol', 'img', 'figure'], recursive=True):
        if el.find_parent(['ul', 'ol']) and el.name not in ('ul', 'ol'):
            continue
        if el.name == 'figure':
            continue
        if el.name == 'img':
            sl = img_slug(el.get('data-src') or el.get('src') or '')
            if sl and sl not in seen_imgs:
                seen_imgs.add(sl)
                blocks.append({'type': 'img', 'slug': sl, 'alt': clean(el.get('alt', ''))})
            continue
        if el.find_parent(['p', 'li']) or (el.name == 'p' and el.find_parent(['h2', 'h3'])):
            continue
        if el.name in ('ul', 'ol'):
            items = [clean(inline(li)) for li in el.find_all('li', recursive=False) if clean(li.get_text())]
            if items:
                blocks.append({'type': 'list', 'items': items})
            continue
        text = clean(inline(el))
        if not text:
            continue
        if el.name in ('h2', 'h3', 'h4'):
            blocks.append({'type': 'h2', 'text': text})
            continue
        # A paragraph that is only underlined/bold short text is a sub-heading in the source.
        only = [c for c in el.children if not (isinstance(c, NavigableString) and not c.strip())]
        if len(only) == 1 and isinstance(only[0], Tag) and only[0].name in ('u', 'strong', 'b') and len(text) < 90:
            blocks.append({'type': 'h2', 'text': text})
        else:
            blocks.append({'type': 'p', 'text': text})
    # The first block of the April posts is a dateline ("Sang Spa – Ubud, 1 April 2026"); keep it as a note.
    if blocks and blocks[0]['type'] == 'p' and re.match(r'^Sang Spa\s+–', blocks[0]['text']):
        blocks[0]['type'] = 'note'
    articles.append({
        'slug': slug,
        'title': title,
        'date': date.group(0) if date else '',
        'readTime': f"{read.group(1)} min read" if read else '',
        'description': desc['content'] if desc else '',
        'cover': cover,
        'blocks': [b for b in blocks if not (b['type'] == 'img' and b.get('slug') == cover and blocks.index(b) < 3)],
    })

json.dump(articles, open(os.path.join(ROOT, 'src', 'data', 'articles.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
for a in articles:
    print(a['date'], '|', a['readTime'], '|', a['title'][:60], '|', len(a['blocks']), 'blocks', '|', sum(b['type'] == 'img' for b in a['blocks']), 'imgs', '|', sum(b['type'] == 'h2' for b in a['blocks']), 'h2')
