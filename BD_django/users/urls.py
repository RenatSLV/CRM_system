from django.urls import path
from users.views import RegisterView, ResetPasswordView, RequestPasswordResetView, VerifyCodeView
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('refresh/', TokenRefreshView.as_view(), name='token_refresh'),

    path('password-request-reset/', RequestPasswordResetView.as_view(), name='password-reset-request'),
    path('verify-code/', VerifyCodeView.as_view(), name='verify_code'),
    path('reset-password/', ResetPasswordView.as_view(), name='reset_password'),
]