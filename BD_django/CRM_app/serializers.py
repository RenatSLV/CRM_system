from rest_framework import serializers
from CRM_app.models import Client, ActivityLog, Deal, Note, Task, Team, Message
from users.models import User
from users.serializers import UserSerializer

class ClientSerializer(serializers.ModelSerializer):
    manager = serializers.PrimaryKeyRelatedField(queryset=User.objects.all(), required=False)
    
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
    # Для чтения клиент как объект
    client = ClientSerializer(read_only=True)
    # Для записи клиент по ID
    client_id = serializers.PrimaryKeyRelatedField(
        queryset=Client.objects.all(),
        source='client',   # связываем с полем client модели
        write_only=True
    )

    class Meta:
        model = Task
        fields = [
            'id', 'title', 'description', 'status', 'due_date',
            'assigned_to', 'client', 'client_id',
            'created_at', 'priority', 'is_completed', 'completed_at'
        ]
        read_only_fields = ['id', 'created_at', 'completed_at']
        
        
class NoteSerializer(serializers.ModelSerializer):
    author = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.all(),
        required=False, allow_null=True
    )
    # Для чтения клиент как объект
    client = ClientSerializer(read_only=True)
    # Для записи клиент по ID
    client_id = serializers.PrimaryKeyRelatedField(
        queryset=Client.objects.all(),
        source='client',   # связываем с полем client модели
        write_only=True
    )

    class Meta:
        model = Note
        fields = [
            'id', 'client', 'client_id', 'author', 'content',
            'created_at', 'updated_at', 'note_type'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']


class DealSerializer(serializers.ModelSerializer):
    # Для чтения клиент как объект
    client = ClientSerializer(read_only=True)
    # Для записи клиент по ID
    client_id = serializers.PrimaryKeyRelatedField(
        queryset=Client.objects.all(),
        source='client',   # связываем с полем client модели
        write_only=True
    )
    manager = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.all(),
        required=False, allow_null=True
    )

    class Meta:
        model = Deal
        fields = [
            'id', 'title', 'client', 'client_id', 'manager',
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
        
class MessageSerializer(serializers.Serializer):
    id = serializers.CharField(read_only=True)
    sender_id = serializers.CharField(read_only=True)
    receiver_id = serializers.CharField()
    text = serializers.CharField(required=False, allow_blank=True)
    files = serializers.ListField(
        child=serializers.CharField(), required=False
    )
    created_at = serializers.DateTimeField(read_only=True)

    def create(self, validated_data):
        msg = Message(**validated_data)
        msg.save()
        return msg

    def update(self, instance, validated_data):
        for key, value in validated_data.items():
            setattr(instance, key, value)
        instance.save()
        return instance
