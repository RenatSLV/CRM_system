from django.shortcuts import render
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.decorators import api_view, permission_classes

from rest_framework.views import APIView
from rest_framework.viewsets import ViewSet
from django.db.models import Q
from rest_framework import status
from rest_framework import viewsets, filters
from rest_framework.response import Response
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated

from users.serializers import UserSerializer, UserUpdateSerializer

from users.models import User
from CRM_app.models import Client, ActivityLog, Task, Deal, Note, Message
from CRM_app.serializers import ClientSerializer, TaskSerializer, DealSerializer, NoteSerializer, MessageSerializer

class MeView(APIView):
    permission_classes = [IsAuthenticated]

    # Получение данных профиля
    def get(self, request):
        serializer = UserSerializer(request.user)
        return Response(serializer.data)

    # Обновление данных профиля
    def patch(self, request):
        serializer = UserUpdateSerializer(
            request.user,
            data=request.data,
            partial=True   # позволяет обновлять только часть полей
        )

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=200)

        return Response(serializer.errors, status=400)
    
class UsersAll(APIView):
    permission_classes = [IsAuthenticated]
    
    def get(self, request):
        users = User.objects.all()
        serializer = UserSerializer(users, many=True)
        return Response(serializer.data)
    

class ClientViewSet(viewsets.ModelViewSet):
    queryset = Client.objects.all()
    serializer_class = ClientSerializer
    permission_classes = [IsAuthenticated]
    
    filter_backends = [filters.SearchFilter, DjangoFilterBackend]
    search_fields = ['full_name', 'email', 'phone', 'company']
    filterset_fields = ['status', 'manager']
    
    def get_queryset(self):
        qs = super().get_queryset()
        return qs.filter(manager=self.request.user)
    
    def get_by_id(self, id):
        qs = super().get_queryset()
        return qs.filter(id=id).first()
            
    def perform_create(self, serializer):
        client = serializer.save(manager=self.request.user)
        
        ActivityLog.objects.create(
            user=self.request.user,
            action=f'Создал Клиента: {client.full_name}',
            related_client=client
        )
    
    def perform_update(self, serializer):
        client = serializer.save()
        
        ActivityLog.objects.create(
            user = self.request.user,
            action = f'Обновил данные Клиента: {client.full_name}',
            related_client = client
        )
    
    def perform_destroy(self, instance):
        ActivityLog.objects.create(
            user=self.request.user,
            action=f"Удалил клиента: {instance.full_name}",
            related_client=instance
        )
        instance.delete()
        
        
class TaskViewSet(viewsets.ModelViewSet):
    queryset = Task.objects.all()
    serializer_class = TaskSerializer
    permission_classes = [IsAuthenticated]
    
    filter_backends = [filters.SearchFilter, DjangoFilterBackend]
    search_fields = ['title', 'description', 'client', 'priority']
    filterset_fields = ['status']
    
    def get_queryset(self):
        """Возвращает задачи, назначенные текущему пользователю"""
        qs = super().get_queryset()
        return qs.filter(assigned_to=self.request.user)
    
    @action(detail=True, methods=['get'])
    def get_by_id(self, request, pk=None):
        """Кастомный эндпоинт для получения задачи по ID"""
        task = self.get_queryset().filter(id=pk).first()
        if task:
            serializer = self.get_serializer(task)
            return Response(serializer.data)
        return Response({"detail": "Not found"}, status=status.HTTP_404_NOT_FOUND)
    
    def perform_create(self, serializer):
        """Создание задачи с назначением текущему пользователю и логированием"""
        task = serializer.save(assigned_to=self.request.user)
        ActivityLog.objects.create(
            user=self.request.user,
            action=f'Создал задачу: {task.title}',
            related_task=task
        )
    
    def perform_update(self, serializer):
        """Обновление задачи с логированием и отметкой о завершении"""
        task = serializer.save()
        if task.is_completed and not task.completed_at:
            task.mark_completed()
        ActivityLog.objects.create(
            user=self.request.user,
            action=f'Обновил задачу: {task.title}',
            related_task=task
        )
    
    def perform_destroy(self, instance):
        """Удаление задачи с логированием"""
        ActivityLog.objects.create(
            user=self.request.user,
            action=f"Удалил задачу: {instance.title}",
            related_task=instance
        )
        instance.delete()


class DealViewSet(viewsets.ModelViewSet):
    queryset = Deal.objects.all()
    serializer_class = DealSerializer
    permission_classes = [IsAuthenticated]
    
    filter_backends = [filters.SearchFilter, DjangoFilterBackend]
    search_fields = ['title', 'note', 'client__name', 'manager__username', 'status']
    filterset_fields = ['status', 'manager', 'client']
    
    def get_queryset(self):
        """Возвращает сделки, связанные с текущим пользователем как менеджером"""
        qs = super().get_queryset()
        return qs.filter(manager=self.request.user)
    
    @action(detail=True, methods=['get'])
    def get_by_id(self, request, pk=None):
        """Кастомный эндпоинт для получения сделки по ID"""
        deal = self.get_queryset().filter(id=pk).first()
        if deal:
            serializer = self.get_serializer(deal)
            return Response(serializer.data)
        return Response({"detail": "Not found"}, status=status.HTTP_404_NOT_FOUND)
    
    def perform_create(self, serializer):
        """Создание сделки с назначением текущему пользователю и логированием"""
        deal = serializer.save(manager=self.request.user)
        ActivityLog.objects.create(
            user=self.request.user,
            action=f'Создал сделку: {deal.title}',
            related_deal=deal
        )
    
    def perform_update(self, serializer):
        """Обновление сделки с логированием"""
        deal = serializer.save()
        ActivityLog.objects.create(
            user=self.request.user,
            action=f'Обновил сделку: {deal.title}',
            related_deal=deal
        )
    
    def perform_destroy(self, instance):
        """Удаление сделки с логированием"""
        ActivityLog.objects.create(
            user=self.request.user,
            action=f"Удалил сделку: {instance.title}",
            related_deal=instance
        )
        instance.delete()


class NoteViewSet(viewsets.ModelViewSet):
    queryset = Note.objects.all()
    serializer_class = NoteSerializer
    permission_classes = [IsAuthenticated]

    filter_backends = [filters.SearchFilter, DjangoFilterBackend]
    search_fields = ['content', 'note_type', 'client__full_name', 'author__username']
    filterset_fields = ['note_type', 'client', 'author']

    def get_queryset(self):
        """
        Возвращает заметки, созданные ТЕКУЩИМ пользователем.
        Чтобы менеджер видел только свои записи.
        """
        qs = super().get_queryset()
        return qs.filter(author=self.request.user)

    @action(detail=True, methods=['get'])
    def get_by_id(self, request, pk=None):
        """
        Кастомный эндпоинт для получения заметки по ID
        """
        note = self.get_queryset().filter(id=pk).first()
        if note:
            serializer = self.get_serializer(note)
            return Response(serializer.data)
        return Response({"detail": "Not found"}, status=404)

    def perform_create(self, serializer):
        """
        При создании автоматически ставим текущего пользователя как автора
        + создаём ActivityLog
        """
        note = serializer.save(author=self.request.user)
        ActivityLog.objects.create(
            user=self.request.user,
            action=f'Создал заметку для клиента {note.client.full_name}',
            related_note=note
        )

    def perform_update(self, serializer):
        """
        Логируем обновление
        """
        note = serializer.save()
        ActivityLog.objects.create(
            user=self.request.user,
            action=f'Обновил заметку для клиента {note.client.full_name}',
            related_note=note
        )

    def perform_destroy(self, instance):
        """
        Логируем удаление
        """
        ActivityLog.objects.create(
            user=self.request.user,
            action=f"Удалил заметку для клиента {instance.client.full_name}",
            related_note=instance
        )
        instance.delete()
        
        
@api_view(['GET'])
def chat_history(request):
    user_id = request.GET.get('user_id')
    me_id = request.GET.get('me_id')  # теперь передаем меня тоже через GET

    if not user_id or not me_id:
        return Response({"error": "user_id and me_id required"}, status=400)
    
    try:
        msgs = Message.objects.filter(
            (Q(sender_id=me_id) & Q(receiver_id=user_id)) |
            (Q(sender_id=user_id) & Q(receiver_id=me_id))
        ).order_by('created_at')
        
        data = [{
            "id": m.id,
            "sender_id": m.sender_id,
            "receiver_id": m.receiver_id,
            "text": m.text,
            "created_at": m.created_at.isoformat(),
        } for m in msgs]

        return Response(data)
    except Exception as e:
        print(e)
        return Response({"error": str(e)}, status=500)