# chat/mongo.py
from pymongo import MongoClient

client = MongoClient('mongodb://localhost:27017/')
db = client['chat_app']  # имя базы MongoDB
messages_collection = db['messages']  # коллекция сообщений
