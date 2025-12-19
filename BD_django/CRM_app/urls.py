from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework import permissions
from drf_yasg.views import get_schema_view
from drf_yasg import openapi
from CRM_app.views import ClientViewSet, TaskViewSet, DealViewSet, NoteViewSet, chat_history

router = DefaultRouter()
# Пример: если у тебя есть ViewSet
router.register(r'clients', ClientViewSet, basename='client')
router.register(r'tasks', TaskViewSet, basename='task')
router.register(r'deals', DealViewSet, basename='deal')
router.register(r'notes', NoteViewSet, basename='note')


schema_view = get_schema_view(
    openapi.Info(
        title="CRM API",
        default_version="v1",
        description="Документация API для CRM системы",
        contact=openapi.Contact(email="support@crm.local"),
        license=openapi.License(name="MIT License"),
    ),
    public=True,
    permission_classes=(permissions.AllowAny,),
)

urlpatterns = [
    path("api/", include(router.urls)),
    path('api/chat/', chat_history, name='chat-history'),
    path("swagger/", schema_view.with_ui("swagger", cache_timeout=0), name="swagger-ui"),
    path("redoc/", schema_view.with_ui("redoc", cache_timeout=0), name="redoc"),
]
