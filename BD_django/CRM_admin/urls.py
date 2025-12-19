from django.contrib import admin
from django.urls import path, include
from CRM_app.views import MeView, UsersAll
from django.conf import settings
from django.conf.urls.static import static
import CRM_app.urls

urlpatterns = [
    path('', include('CRM_app.urls')),
    path('admin/', admin.site.urls),
    path('api/users/', include('users.urls')),
    path('api/user/me/', MeView.as_view(), name='user-me'),  
    path('api/user/all/', UsersAll.as_view(), name='user-all'),  
    
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)