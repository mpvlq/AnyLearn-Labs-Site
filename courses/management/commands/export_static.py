"""
Export the whole site as static files for hosting that cannot run Django (home.pl).

    python manage.py export_static            # -> dist/homepl/

Every page is rendered to <path>/index.html, the knowledge graph data to a JSON
file, and static/media files are copied. The forms post to formularz.php
(deploy/homepl/), which sends the e-mails with PHP. Upload the CONTENTS of the
output folder to the domain's main folder on the server.
"""
import json
import re
import shutil
from pathlib import Path
from urllib.parse import urlsplit

from django.conf import settings
from django.core.management.base import BaseCommand, CommandError
from django.test import Client
from django.test.utils import override_settings
from django.urls import reverse

from blog.models import BlogPost
from courses.models import Course

SKIP_NAMES = ('tmpclaude',)
LINK_RE = re.compile(r'''(?:href|src|action)\s*=\s*["'](/[^"'#?]*)''')


def copy_tree(src, dst):
    for path in Path(src).rglob('*'):
        rel = path.relative_to(src)
        if any(part.startswith(SKIP_NAMES) or part == '__pycache__' for part in rel.parts):
            continue
        target = Path(dst) / rel
        if path.is_dir():
            target.mkdir(parents=True, exist_ok=True)
        else:
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(path, target)


class Command(BaseCommand):
    help = 'Export the site as static HTML + formularz.php for home.pl hosting.'

    def add_arguments(self, parser):
        parser.add_argument('--output', default=str(settings.BASE_DIR / 'dist' / 'homepl'),
                            help='Output folder (default: dist/homepl). It is emptied first.')

    def handle(self, *args, **options):
        out = Path(options['output'])
        if out.exists():
            shutil.rmtree(out)
        out.mkdir(parents=True)

        pages = [
            reverse('courses:home'),
            reverse('courses:course_list'),
            reverse('blog:blog_list'),
            reverse('courses:cooperation'),
            reverse('courses:about'),
            reverse('courses:privacy'),
        ]
        if settings.COURSES_OPEN:
            pages += [reverse('courses:course_detail', args=[c.slug])
                      for c in Course.objects.filter(is_published=True)]
        pages += [reverse('blog:blog_detail', args=[p.slug])
                  for p in BlogPost.objects.filter(is_published=True)]

        with override_settings(STATIC_EXPORT=True, DEBUG=False, ALLOWED_HOSTS=['testserver']):
            client = Client(raise_request_exception=True)
            for url in pages:
                response = client.get(url)
                if response.status_code != 200:
                    raise CommandError(f'{url} returned {response.status_code}')
                target = out / url.strip('/') / 'index.html'
                target.parent.mkdir(parents=True, exist_ok=True)
                target.write_bytes(response.content)
                self.stdout.write(f'  page  {url}')

            graph = client.get(reverse('blog:graph_data'))
            graph_file = out / 'blog' / 'api' / 'graph-data.json'
            graph_file.parent.mkdir(parents=True, exist_ok=True)
            graph_file.write_text(json.dumps(graph.json(), ensure_ascii=False), encoding='utf-8')
            self.stdout.write('  data  /blog/api/graph-data.json')

        for static_dir in settings.STATICFILES_DIRS:
            copy_tree(static_dir, out / settings.STATIC_URL.strip('/'))
        if Path(settings.MEDIA_ROOT).exists():
            copy_tree(settings.MEDIA_ROOT, out / settings.MEDIA_URL.strip('/'))
        copy_tree(settings.BASE_DIR / 'deploy' / 'homepl', out)

        missing = self.check_links(out)
        if missing:
            for page, link in missing:
                self.stderr.write(f'  missing: {link}  (linked from {page})')
            raise CommandError(f'{len(missing)} broken internal link(s) - see above')

        self.stdout.write(self.style.SUCCESS(
            f'Exported {len(pages)} pages to {out}. Upload the folder CONTENTS to your domain folder.'))

    @staticmethod
    def check_links(out):
        """Every root-relative href/src/action in the HTML must exist in the export."""
        missing = []
        for page in out.rglob('*.html'):
            for link in set(LINK_RE.findall(page.read_text(encoding='utf-8'))):
                path = urlsplit(link).path
                target = out / path.lstrip('/')
                if not (target.is_file() or (target / 'index.html').is_file()):
                    missing.append((page.relative_to(out).as_posix(), link))
        return missing
