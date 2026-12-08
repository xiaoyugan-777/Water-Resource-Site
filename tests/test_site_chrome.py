import re
import unittest
from pathlib import Path
from urllib.parse import urljoin


ROOT = Path(__file__).resolve().parents[1]
HEADER = re.compile(r'<header class="landing-header">.*?</header>\s*'
                    r'<nav class="nature-navigation"[^>]*>.*?</nav>', re.S)
FOOTER = re.compile(r'<section id="contact" class="landing-contact-page community-contact"[^>]*>'
                    r'.*?<footer class="hub-footer">.*?</footer>\s*</section>', re.S)
URL_ATTR = re.compile(r'\b(href|src|action)="([^"]+)"')


def normalized(block, page):
    base = f'https://hub.example/{page.relative_to(ROOT).as_posix()}'

    def resolve(match):
        url = match[2] if match[2] == '#contact' else urljoin(base, match[2])
        return f'{match[1]}="{url}"'

    return ' '.join(URL_ATTR.sub(resolve, block).split())


class SiteChromeTests(unittest.TestCase):
    def test_public_pages_match_homepage_header_and_complete_footer(self):
        home = ROOT / 'index.html'
        homepage = home.read_text(encoding='utf-8')
        for page in [home, *sorted((ROOT / 'pages').glob('*.html'))]:
            with self.subTest(page=page.name):
                source = page.read_text(encoding='utf-8')
                for region in (HEADER, FOOTER):
                    baseline, = region.findall(homepage)
                    current, = region.findall(source)
                    self.assertEqual(normalized(current, page), normalized(baseline, home))
                ids = re.findall(r'\bid="([^"]+)"', FOOTER.search(source)[0])
                self.assertEqual(len(ids), len(set(ids)))
                for key in ids:
                    self.assertEqual(source.count(f' id="{key}"'), 1, key)
