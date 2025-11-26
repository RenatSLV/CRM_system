from django.db import models
from users.models import User
from time import timezone

class Client(models.Model):
    STATUS_CHOICES = (
        ('potential', 'Поненциальный'),
        ('active', 'Активный'),
        ('left', 'Ушёл'),
    )

    full_name = models.CharField(max_length=255)
    email = models.EmailField(blank=True, null=True)
    phone = models.CharField(max_length=20, blank=True, null=True)
    company = models.CharField(max_length=255, blank=True, null=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='potential')
    created_at = models.DateTimeField(auto_now_add=True)

    manager = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='clients')
    
    source = models.CharField(
    max_length=50,
    choices=[
        ('website', 'Сайт'),
        ('referral', 'Рекомендация'),
        ('cold_call', 'Холодный звонок'),
        ('ad', 'Реклама'),
        ('other', 'Другое'),
    ],
    default='other',
    help_text="Откуда пришёл клиент"
    )

    last_contact_date = models.DateTimeField(null=True, blank=True)
    notes_count = models.PositiveIntegerField(default=0)

    def __str__(self):
        return self.full_name
    

class Task(models.Model):
    STATUS_CHOICES = (
        ('pending', 'Ожидает'),
        ('completed', 'Выполнено'),
        ('overdue', 'Просрочено'),
    )
    PRIORITY_CHOICES = (
    ('low', 'Низкий'),
    ('medium', 'Средний'),
    ('high', 'Высокий'),
    )

    title = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    due_date = models.DateField(null=True, blank=True)

    assigned_to = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='tasks')
    client = models.ForeignKey(Client, on_delete=models.CASCADE, related_name='tasks')

    created_at = models.DateTimeField(auto_now_add=True)

    priority = models.CharField(max_length=10, choices=PRIORITY_CHOICES, default='medium')
    is_completed = models.BooleanField(default=False)
    completed_at = models.DateTimeField(null=True, blank=True)
    
    def __str__(self):
        return f"На задачу {self.title} назначен: {self.assigned_to}"
    
    def mark_completed(self):
        self.status = 'completed'
        self.completed_at = timezone.now()
        self.save()
    

class Note(models.Model):
    NOTE_TYPE_CHOICES = (
        ('call', 'Звонок'),
        ('meeting', 'Встреча'),
        ('email', 'Письмо'),
        ('other', 'Другое'),
    )
    
    client = models.ForeignKey(Client, on_delete=models.CASCADE, related_name='notes')
    author = models.ForeignKey(User, on_delete=models.SET_NULL, blank=True, null=True, related_name='notes')
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    note_type = models.CharField(max_length=20, choices=NOTE_TYPE_CHOICES, default='other')

    def __str__(self):
        return f"Заметка от {self.author} для {self.client}"
    

class Deal(models.Model):
    STATUS_CHOICES = (
        ('new', 'Новая'),
        ('in_progress', 'В работе'),
        ('completed', 'Завершена'),
        ('cancelled', 'Отменена'),
    )

    title = models.CharField(max_length=255)
    client = models.ForeignKey(Client, on_delete=models.CASCADE, related_name='deals')
    manager = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='deals')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='new')
    amount = models.DecimalField(max_digits=12, decimal_places=2)
    start_date = models.DateField()
    end_date = models.DateField(null=True, blank=True)
    note = models.TextField(null=True, blank=True)
    probability = models.PositiveIntegerField(default=50, help_text="Вероятность успеха (%)")

    updated_at = models.DateTimeField(auto_now=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.title} ({self.status})"


class ActivityLog(models.Model):
    user = models.ForeignKey(User, on_delete=models.SET_NULL, null=True)
    action = models.CharField(max_length=255)
    timestamp = models.DateTimeField(auto_now_add=True)
    related_client = models.ForeignKey(Client, on_delete=models.SET_NULL, null=True, blank=True)
    related_task = models.ForeignKey(Task, on_delete=models.SET_NULL, null=True, blank=True)
    
    def __str__(self):
        return f'{self.user} - {self.action}'
    
    
class Team(models.Model):
    name = models.CharField(max_length=100)
    members = models.ManyToManyField(User, related_name='teams')
    
    def count_members(self):
        count = self.members.count()
        return f'There are {count} manager in the team'
