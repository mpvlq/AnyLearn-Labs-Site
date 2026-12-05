from django.urls import path
from . import views

app_name = 'courses'

urlpatterns = [
    path('', views.home, name='home'),
    path('courses/', views.course_list, name='course_list'),
    path('courses/<slug:slug>/', views.course_detail, name='course_detail'),
    path('courses/<slug:slug>/enroll/', views.enroll_course, name='enroll_course'),
    path('newsletter/subscribe/', views.newsletter_subscribe, name='newsletter_subscribe'),
    path('contact/', views.contact_form, name='contact_form'),
    path('wspolpraca/', views.cooperation, name='cooperation'),
    path('o-nas/', views.about, name='about'),
    path('prywatnosc/', views.privacy, name='privacy'),
]
