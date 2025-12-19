# chat/consumers.py
import json
from channels.generic.websocket import AsyncWebsocketConsumer
from .mongo import messages_collection
from datetime import datetime

class ChatConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        self.room_name = self.scope['url_route']['kwargs']['room_name']
        self.room_group_name = f'chat_{self.room_name}'

        await self.channel_layer.group_add(
            self.room_group_name,
            self.channel_name
        )
        await self.accept()

        # При подключении можно подгрузить последние 50 сообщений
        last_messages = list(messages_collection.find({'room': self.room_name}).sort('created_at', -1).limit(50))
        for msg in reversed(last_messages):
            await self.send(text_data=json.dumps({
                'user': msg['user'],
                'message': msg['message'],
                'created_at': str(msg['created_at'])
            }))

    async def disconnect(self, close_code):
        await self.channel_layer.group_discard(
            self.room_group_name,
            self.channel_name
        )

    async def receive(self, text_data):
        data = json.loads(text_data)
        message = data['message']
        user = data['user']

        # Сохраняем в MongoDB
        messages_collection.insert_one({
            'room': self.room_name,
            'user': user,
            'message': message,
            'created_at': datetime.utcnow()
        })

        # Отправляем всем в комнате
        await self.channel_layer.group_send(
            self.room_group_name,
            {
                'type': 'chat_message',
                'message': message,
                'user': user
            }
        )

    async def chat_message(self, event):
        await self.send(text_data=json.dumps({
            'message': event['message'],
            'user': event['user']
        }))
