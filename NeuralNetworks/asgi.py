import os
from django.core.asgi import get_asgi_application
from channels.routing import ProtocolTypeRouter, URLRouter
from channels.auth import AuthMiddlewareStack
from django.urls import path
#from base import consumers  # your app where you will put the WebSocket consumer
import base.routing
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'NeuralNetworks.settings')

# Standard HTTP ASGI application
django_asgi_app = get_asgi_application()

# Define Channels routing
application = ProtocolTypeRouter({
    "http": django_asgi_app,  # normal HTTP requests
    "websocket": AuthMiddlewareStack(
        URLRouter(
             base.routing.websocket_urlpatterns
        )
    ),
})
