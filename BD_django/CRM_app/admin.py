from django.contrib import admin
from CRM_app.models import Client, Note, Task, Deal

@admin.register(Client)
class ClientAdmin(admin.ModelAdmin):
    list_display = ('full_name', 'email', 'phone', 'company', 'status', 'created_at')
    search_fields = ('full_name', 'email', 'company')
    list_filter = ('status', )


@admin.register(Note)
class NoteAdmin(admin.ModelAdmin):
    list_display = ('client', 'author', 'content', 'created_at')
    list_filter  = ('client', 'author')


@admin.register(Task)
class TaskAdmin(admin.ModelAdmin):
    list_display = ('title', 'description', 'status', 'due_date', 'assigned_to', 'client', 'created_at')
    search_fields = ('title', 'description', 'due_date')
    list_filter = ('status', )


@admin.register(Deal)
class DealAdmin(admin.ModelAdmin):
    list_display = ('title', 'client', 'manager', 'status', 'amount', 'start_date', 'end_date', 'note')
    search_fields = ('title', 'client', 'amount', 'manager')
    list_filter = ('status', )
