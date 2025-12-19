from django.db.models.signals import post_save
from django.dispatch import receiver
from .models import User
from users.utils.avatar_generator import generate_avatar


@receiver(post_save, sender=User)
def generate_default_avatar(sender, instance, created, **kwargs):
    if created and not instance.avatar:
        # Берём первую букву полного имени
        first_letter = instance.full_name[0] if instance.full_name else "U"

        avatar = generate_avatar(first_letter)
        instance.avatar.save(f"{instance.pk}.png", avatar, save=True)
