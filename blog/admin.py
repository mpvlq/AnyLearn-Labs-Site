from django.contrib import admin
from .models import BlogPost, BlogCategory, GraphNode, GraphEdge


@admin.register(BlogPost)
class BlogPostAdmin(admin.ModelAdmin):
    list_display = ['title', 'category', 'order', 'author', 'published_at', 'read_time', 'is_published']
    list_editable = ['category', 'order']
    list_filter = ['is_published', 'category', 'created_at', 'published_at']
    search_fields = ['title', 'content', 'excerpt', 'article_nodes']
    prepopulated_fields = {'slug': ('title',)}
    date_hierarchy = 'published_at'
    ordering = ['-published_at']

    def formfield_for_dbfield(self, db_field, request, **kwargs):
        field = super().formfield_for_dbfield(db_field, request, **kwargs)
        if db_field.name == 'featured_image_source':
            field.widget.attrs['placeholder'] = '<a href="https://example.com">Odwiedź stronę</a>'
        return field

    fieldsets = (
        ('Podstawowe informacje', {
            'fields': ('title', 'slug', 'author', 'category', 'order')
        }),
        ('Treść', {
            'fields': ('excerpt', 'content', 'featured_image', 'featured_image_source'),
            'description': (
                'Format treści za pomocą HTML:<br>'
                '• <strong>&lt;p&gt;Akapit tekstu&lt;/p&gt;</strong> - dla akapitów<br>'
                '• <strong>&lt;h2&gt;Podtytuł&lt;/h2&gt;</strong> - dla podtytułów<br>'
                'Każdy akapit i podtytuł musi być zamknięty w odpowiednim tagu.'
            )
        }),
        ('Graf wiedzy', {
            'fields': ('article_nodes',),
            'description': (
                'Węzły grafu wiedzy do podświetlenia w tym artykule. '
                'Podaj ID węzłów oddzielone przecinkami, np.: mindset, persistence, dweck. '
                '<br><br><strong>Dostępne węzły:</strong><br>'
                '<strong>Terminy:</strong> sdl, srl, meta, mindset, motiv, test, space, dd, illus, forget, ei, dual, gen, inter, clt, dp, jol, goal, transfer, td<br>'
                '<strong>Pojęcia:</strong> forethought, performance, selfref, self_control, meta_know, meta_reg, persistence, autonomy, competence, relatedness, overjust, fluency, prior_know, encoding, discrimination, working_mem, schema, intrinsic_load, extraneous_load, germane_load, feedback, mere_rep, dunning, mastery, perfgoal, near, far, hyperbolic, delayed_grat, impl_int, precommit<br>'
                '<strong>Badacze:</strong> knowles, grow, zimmerman, flavell, dweck, deci_ryan, roediger, ebbinghaus, cepeda, bjork, koriat, metcalfe, pressley, dunlosky, paivio, mayer, slamecka, rohrer, sweller, ericsson, locke, ames, elliot, thorndike, ainslie, mischel, gollwitzer<br>'
                '<strong>Artykuł „Od wiedzy do mądrości”:</strong> art_dikw, art_dane, art_informacja, art_wiedza, art_madrosc, art_know_nothing, art_know_how, art_know_why, art_pulapka, art_zasady_pod_maska, art_trzy_pytania, art_stosowanie, art_zasada_1_do_1, art_ocena_wyniku, art_ackoff, art_zeleny, art_eliot'
            )
        }),
        ('Metadane', {
            'fields': ('read_time', 'published_at', 'is_published')
        }),
    )


@admin.register(BlogCategory)
class BlogCategoryAdmin(admin.ModelAdmin):
    list_display = ['name', 'slug', 'order']
    list_editable = ['order']
    prepopulated_fields = {'slug': ('name',)}


@admin.register(GraphNode)
class GraphNodeAdmin(admin.ModelAdmin):
    list_display = ['node_id', 'label', 'kind', 'week', 'day', 'order']
    list_filter = ['kind', 'week']
    search_fields = ['node_id', 'label', 'summary']
    list_editable = ['order']
    ordering = ['week', 'day', 'kind', 'order']

    fieldsets = (
        ('Identyfikacja', {
            'fields': ('node_id', 'label', 'kind')
        }),
        ('Lokalizacja w kursie', {
            'fields': ('week', 'day')
        }),
        ('Treść', {
            'fields': ('summary', 'example')
        }),
        ('Organizacja', {
            'fields': ('order',),
            'classes': ('collapse',)
        }),
    )


@admin.register(GraphEdge)
class GraphEdgeAdmin(admin.ModelAdmin):
    list_display = ['source', 'relation', 'target', 'basis', 'order']
    list_filter = ['basis', 'source__week']
    search_fields = ['source__label', 'target__label', 'relation']
    list_editable = ['order']
    autocomplete_fields = ['source', 'target']
    ordering = ['source', 'order']

    fieldsets = (
        ('Relacja', {
            'fields': ('source', 'relation', 'target', 'basis')
        }),
        ('Organizacja', {
            'fields': ('order',),
            'classes': ('collapse',)
        }),
    )
