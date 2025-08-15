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

class RegisterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    

class RequestPasswordResetView(APIView):
    def post(self, request):
        email = request.data.get('email')
        try:
            user = User.objects.get(email=email)
        except User.DoesNotExist:
            return Response({'error': 'Пользователь не найден'}, status=status.HTTP_404_NOT_FOUND)
        
        code = str(random.randint(100000, 999999))
        PasswordResetCode.objects.create(
            user=user,
            code=code,
            expires_at=now() + timedelta(minutes=10)
            )

        send_mail(
            "Восстановление пароля",
            f"Ваш код для восстановления: {code}",
            "coreCRMSystem@mail.com",
            [email]
        )

        return Response({'message':'Код отправлен'})


class VerifyCodeView(APIView):
    def post(self, request):
        email = request.data.get('email')
        code = request.data.get('code')
        try:
            user = User.objects.get(email=email)
            reset_code = PasswordResetCode.objects.filter(user=user, code=code).last()

            if not reset_code or reset_code.expires_at < now():
                return Response({'error': 'Код недействителен'}, status=status.HTTP_400_BAD_REQUEST)
            
            return Response(({'message': 'Код верный'}))
        
        except User.DoesNotExist:
            return Response({'error': "Пользователь не найден"}, status=status.HTTP_404_NOT_FOUND)
        

class ResetPasswordView(APIView):
    def post(self, request):
        email = request.data.get('email')
        new_password = request.data.get('new_password')


        try:
            user = User.objects.get(email=email)
            user.set_password(new_password)
            user.save()
            return Response({'message': "Пароль успешно изменён"})
        except User.DoesNotExist:
            return Response({'error': 'Пароль успешно изменён'}, status=status.HTTP_404_NOT_FOUND)