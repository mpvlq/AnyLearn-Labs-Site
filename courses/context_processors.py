from django.conf import settings


def site_flags(request):
    """Expose site-wide switches to templates."""
    return {
        # Rendering for the static (home.pl) build
        'static_export': getattr(settings, 'STATIC_EXPORT', False),
        # Course pages can be opened; when False, cards show "Dostępny wkrótce"
        'courses_open': getattr(settings, 'COURSES_OPEN', False),
    }
