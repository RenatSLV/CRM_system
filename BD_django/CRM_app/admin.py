from django.contrib import admin
from CRM_app.models import Client, Note, Task, Deal, ActivityLog, Team

@admin.register(Client)
class ClientAdmin(admin.ModelAdmin):
    list_display = ('full_name', 'email', 'phone', 'company', 'status', 'created_at', 'manager', 'source', 'last_contact_date', 'notes_count')
    search_fields = ('full_name', 'email', 'company')
    list_filter = ('status', )


@admin.register(Note)
class NoteAdmin(admin.ModelAdmin):
    list_display = ('client', 'author', 'content', 'created_at', 'updated_at', 'note_type')
    list_filter  = ('client', 'author')


@admin.register(Task)
class TaskAdmin(admin.ModelAdmin):
    list_display = ('title', 'description', 'status', 'due_date', 'assigned_to', 'client', 'created_at', 'priority', 'completed_at')
    search_fields = ('title', 'description', 'due_date')
    list_filter = ('status', )


@admin.register(Deal)
class DealAdmin(admin.ModelAdmin):
    list_display = ('title', 'client', 'manager', 'status', 'amount', 'start_date', 'end_date', 'note', 'probability', 'updated_at', 'created_at')
    search_fields = ('title', 'client', 'amount', 'manager')
    list_filter = ('status', )
    
@admin.register(ActivityLog)
class ActivityLogAdmin(admin.ModelAdmin):
    list_display = ('user', 'action', 'timestamp', 'related_client', 'related_task')
    search_fields = ('user', 'timestamp')
    list_filter = ('user',)
    
@admin.register(Team)
class TeamAdmin(admin.ModelAdmin):
    list_display = ('name', 'count_members')
    search_fields = ('name', )
