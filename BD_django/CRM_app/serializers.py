from rest_framework import serializers
from CRM_app.models import Client, ActivityLog, Deal, Note, Task, Team
from users.models import User
from users.serializers import UserSerializer

class ClientSerializer(serializers.ModelSerializer):
    manager = serializers.PrimaryKeyRelatedField(queryser=User.objects.all(), required=False)
    
    class Meta:
        model = Client
        fields = [
            'id', 'full_name', 'email', 'phone', 'company', 
            'status','created_at', 'manager', 'source', 
            'last_contact_date', 'notes_count'
        ]
        
        read_only_fields = [
            'id', 'created_at', 'manager'
        ]
        

class TaskSerializer(serializers.ModelSerializer):
    assigned_to = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.all(),
        required=False,
        allow_null=True
    )
    client = serializers.PrimaryKeyRelatedField(queryset=Client.objects.all())

    class Meta:
        model = Task
        fields = [
            'id', 'title', 'description', 'status', 'due_date',
            'assigned_to', 'client', 'created_at',
            'priority', 'is_completed', 'completed_at'
        ]
        read_only_fields = ['id', 'created_at', 'completed_at']


class NoteSerializer(serializers.ModelSerializer):
    client = serializers.PrimaryKeyRelatedField(queryset=Client.objects.all())
    author = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.all(),
        required=False, allow_null=True
    )

    class Meta:
        model = Note
        fields = [
            'id', 'client', 'author', 'content',
            'created_at', 'updated_at', 'note_type'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']


class DealSerializer(serializers.ModelSerializer):
    client = serializers.PrimaryKeyRelatedField(queryset=Client.objects.all())
    manager = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.all(),
        required=False, allow_null=True
    )

    class Meta:
        model = Deal
        fields = [
            'id', 'title', 'client', 'manager',
            'status', 'amount', 'start_date', 'end_date',
            'note', 'probability', 'updated_at', 'created_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']


class ActivityLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = ActivityLog
        fields = [
            'id', 'user', 'action', 'timestamp',
            'related_client', 'related_task'
        ]
        read_only_fields = ['id', 'timestamp']


class TeamSerializer(serializers.ModelSerializer):
    members = serializers.PrimaryKeyRelatedField(
        many=True,
        queryset=User.objects.all()
    )

    class Meta:
        model = Team
        fields = ['id', 'name', 'members']
