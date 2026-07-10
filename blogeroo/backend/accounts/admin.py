from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .models import User


class BlogerooUserAdmin(UserAdmin):
    fieldsets = UserAdmin.fieldsets + (
        ('Blogeroo profile', {'fields': ('name', 'profile_pic')}),
    )
    add_fieldsets = UserAdmin.add_fieldsets + (
        ('Blogeroo profile', {'fields': ('name', 'profile_pic')}),
    )
    list_display = ('username', 'email', 'name', 'is_staff')
    search_fields = ('username', 'email', 'name')


admin.site.register(User, BlogerooUserAdmin)
