from django.urls import re_path

from .consumers import BoundaryConsumer

websocket_urlpatterns=[
    re_path(r'ws/boundary/$',BoundaryConsumer.as_asgi()),
]

