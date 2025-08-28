from rest_framework import serializers
from users.models import User

class UserSerializer(serializers.ModelSerializer):
    avatar = serializers.ImageField(use_url=True, required=False)

    class Meta:
        model = User
        fields = ['id', 'email', 'full_name', 'role', 'avatar', 'phone_number']
