from django.contrib import admin
from django.urls import path, include

# 1. Add these two imports
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', include('base.urls')),
    path('generate/',include('api.urls')),
    path('boundry',include('api2.urls')),
]

# 2. Add this block of code at the very end
# if settings.DEBUG:
#     urlpatterns += static(settings.STATIC_URL, document_root=settings.STATICFILES_DIRS[0])    