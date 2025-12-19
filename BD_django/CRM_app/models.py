from django.db import models
from users.models import User
from mongoengine import Document, StringField, DateTimeField, ReferenceField, ListField, URLField
from time import timezone
import datetime

class Client(models.Model):
    STATUS_CHOICES = (
        ('potential', 'Potential'),
        ('active', 'Active'),
        ('left', 'Left'),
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
        ('website', 'Website'),
        ('referral', 'Referral'),
        ('cold_call', 'Cold call'),
        ('ad', 'Ad'),
        ('other', 'Other'),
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
        ('pending', 'Pending'),
        ('completed', 'Completed'),
        ('overdue', 'Overdue'),
    )
    PRIORITY_CHOICES = (
    ('low', 'Low'),
    ('medium', 'Medium'),
    ('high', 'High'),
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
        ('call', 'Call'),
        ('meeting', 'Meeting'),
        ('email', 'Email'),
        ('other', 'Other'),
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
        ('new', 'New'),
        ('in_progress', 'In progress'),
        ('completed', 'Completed'),
        ('cancelled', 'Cancelled'),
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
    related_deal = models.ForeignKey(Deal, on_delete=models.SET_NULL, null=True, blank=True)
    related_note = models.ForeignKey(Note, on_delete=models.SET_NULL, null=True, blank=True)
    
    def __str__(self):
        return f'{self.user} - {self.action}'
    
    
class Team(models.Model):
    name = models.CharField(max_length=100)
    members = models.ManyToManyField(User, related_name='teams')
    
    def count_members(self):
        count = self.members.count()
        return f'There are {count} manager in the team'
    
class Message(Document):
    sender_id = StringField(required=True)
    receiver_id = StringField(required=True)

    text = StringField()
    files = ListField(URLField())
    created_at = DateTimeField(default=datetime.datetime.utcnow)
    read = StringField(default="false")
