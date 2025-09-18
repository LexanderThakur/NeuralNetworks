from django.urls import path

from . import views

urlpatterns=[
    path('circles',views.circles),
]