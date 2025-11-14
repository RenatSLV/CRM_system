from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User

# Email: admin@admin.ru
# Full name: admin
# Role: admin

class UserAdmin(BaseUserAdmin):
    ordering = ['id']
    list_display =  ['avatar', 'email', 'full_name', 'role', 'phone_number', 'is_active', 'position', 'date_joined', 'last_login_ip', 'is_staff']
    fieldsets = (
        (None, {'fields': ('email', 'password')}),
        ('Личная информация', {'fields': ('full_name',)}),
        ('Права доступа', {'fields': ('role', 'is_staff', 'is_superuser')}),
        ('Другое', {'fields': ('last_login',)}),
    )
    add_fieldsets = (
        (None, {
            'classes': ('wide',),
            'fields': ('email', 'full_name', 'role', 'password1', 'password2'),
        }),
    )
    search_fields = ['email']


admin.site.register(User, UserAdmin)
