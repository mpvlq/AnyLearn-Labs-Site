from django.utils.text import slugify as django_slugify


def slugify(value):
    """Django's slugify drops the letter "ł" instead of turning it into "l"."""
    return django_slugify(str(value).replace('ł', 'l').replace('Ł', 'L'))
