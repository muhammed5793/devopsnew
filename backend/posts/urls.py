from django.urls import path
from . import views

urlpatterns = [
    path("hello/", views.hello),
    path("posts/", views.post_list_create),
]

