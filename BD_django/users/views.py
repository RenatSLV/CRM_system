import random
from datetime import timedelta
from django.utils.timezone import now
from django.core.mail import send_mail
from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .serializers import RegisterSerializer
from rest_framework.permissions import AllowAny
from users.models import User, PasswordResetCode
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        # Добавляем кастомные поля в payload
        token['email'] = user.email
        token['full_name'] = user.full_name
        token['role'] = user.role
        return token

class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        user = serializer.user  # ← вот так правильно

        # Обновляем IP
        ip = self.get_client_ip(request)
        user.last_login_ip = ip

        # Отмечаем что пользователь входил впервые
        if not user.first_login_done:
            user.first_login_done = True

        # Активируем пользователя (если хочешь)
        if not user.is_active:
            user.is_active = True

        user.save()

        # Возвращаем токены
        return Response(serializer.validated_data, status=status.HTTP_200_OK)

    def get_client_ip(self, request):
        x_forwarded_for = request.META.get('HTTP_X_FORWARDED_FOR')
        if x_forwarded_for:
            return x_forwarded_for.split(',')[0]
        return request.META.get('REMOTE_ADDR')


class RegisterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        
        if User.objects.filter(email=request.data.get('email')).exists():
            return Response(
                {"email": "A user with this email already exists"},
                status=status.HTTP_400_BAD_REQUEST
            )
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        print(serializer.errors)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    

class RequestPasswordResetView(APIView):
    def post(self, request):
        email = request.data.get('email')
        try:
            user = User.objects.get(email=email)
        except User.DoesNotExist:
            return Response({'error': 'User not found'}, status=status.HTTP_404_NOT_FOUND)
        
        code = str(random.randint(100000, 999999))
        PasswordResetCode.objects.create(
            user=user,
            code=code,
            expires_at=now() + timedelta(minutes=10)
            )

        send_mail(
            subject="🔐 Восстановление пароля — CoreCRM",
            message=(
                f"Здравствуйте, {user.full_name}!\n\n"
                f"Вы запросили восстановление пароля для своей учетной записи в CoreCRM.\n\n"
                f"Ваш код для восстановления: {code}\n\n"
                f"⚠️ Код действителен в течение 10 минут.\n"
                f"Если вы не запрашивали восстановление пароля, просто проигнорируйте это письмо.\n\n"
                f"С уважением,\n"
                f"Команда CoreCRM"
            ),
            from_email="coreCRMSystem@mail.com",
            recipient_list=[email]
        )

        return Response({'message':'Message sended'})


class VerifyCodeView(APIView):
    def post(self, request):
        email = request.data.get('email')
        code = request.data.get('code')
        try:
            user = User.objects.get(email=email)
            reset_code = PasswordResetCode.objects.filter(user=user, code=code).last()

            if not reset_code or reset_code.expires_at < now():
                return Response({'error': 'Code invalid'}, status=status.HTTP_400_BAD_REQUEST)
            
            return Response({'message': 'Code valid'})
        
        except User.DoesNotExist:
            return Response({'error': "User not found"}, status=status.HTTP_404_NOT_FOUND)
        

class ResetPasswordView(APIView):
    def post(self, request):
        email = request.data.get('email')
        code = request.data.get('code')
        new_password = request.data.get('new_password')

        try:
            user = User.objects.get(email=email)
        except User.DoesNotExist:
            return Response({'error': 'User not found'}, status=status.HTTP_404_NOT_FOUND)

        # Ищем код
        try:
            reset_code = PasswordResetCode.objects.get(user=user, code=code)
        except PasswordResetCode.DoesNotExist:
            return Response({'error': 'Invalid code'}, status=status.HTTP_400_BAD_REQUEST)

        # Проверяем срок действия
        if reset_code.expires_at < now():
            return Response({'error': 'Code expired'}, status=status.HTTP_400_BAD_REQUEST)

        # проверка длтны пароля не меньше 6
        if len(new_password)<6:
            return Response({'error': "Password must contain 6 characters!!"})
        
        # Меняем пароль
        user.set_password(new_password)
        user.save()

        # Удаляем код, чтобы нельзя было повторно использовать
        reset_code.delete()

        return Response({'message': "Password successfully changed"})
    
