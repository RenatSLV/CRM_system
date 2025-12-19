from PIL import Image, ImageDraw, ImageFont
import random
from io import BytesIO
from django.core.files.base import ContentFile


def generate_avatar(letter, size=256):
    color1 = tuple(random.randint(0, 255) for _ in range(3))
    color2 = tuple(random.randint(0, 255) for _ in range(3))

    img = Image.new("RGB", (size, size), color1)
    draw = ImageDraw.Draw(img)

    # Градиент
    for y in range(size):
        ratio = y / size
        r = int(color1[0] * (1 - ratio) + color2[0] * ratio)
        g = int(color1[1] * (1 - ratio) + color2[1] * ratio)
        b = int(color1[2] * (1 - ratio) + color2[2] * ratio)
        draw.line([(0, y), (size, y)], fill=(r, g, b))

    # Текст (первая буква)
    letter = letter.upper()

    # Подгружаем шрифт
    try:
        font = ImageFont.truetype("arial.ttf", int(size * 0.45))
    except:
        font = ImageFont.load_default()

    # textbbox заменяет textsize
    bbox = draw.textbbox((0, 0), letter, font=font)
    text_width = bbox[2] - bbox[0]
    text_height = bbox[3] - bbox[1]

    # Центрируем текст
    position = ((size - text_width) / 2, (size - text_height) / 2)

    draw.text(position, letter, fill="white", font=font)

    buffer = BytesIO()
    img.save(buffer, format="PNG")
    return ContentFile(buffer.getvalue(), name=f"{letter}.png")
