# chat/middleware.py
from urllib.parse import parse_qs
from rest_framework_simplejwt.tokens import UntypedToken
from channels.db import database_sync_to_async
from django.contrib.auth import get_user_model
from channels.middleware import BaseMiddleware
from jwt import decode as jwt_decode
from django.conf import settings

@database_sync_to_async
def get_user(user_id):
    User = get_user_model()
    return User.objects.get(id=user_id)

class JWTAuthMiddleware(BaseMiddleware):
    async def __call__(self, scope, receive, send):
        query_string = parse_qs(scope['query_string'].decode())
        token = query_string.get('token')
        if token:
            try:
                decoded_data = jwt_decode(token[0], settings.SECRET_KEY, algorithms=["HS256"])
                scope['user'] = await get_user(decoded_data['user_id'])
            except Exception as e:
                scope['user'] = None
        return await super().__call__(scope, receive, send)
