import os
import uuid

from django.contrib.auth.models import AbstractUser
from django.db import models


def profile_pic_upload_path(instance, filename):
    """Store each profile picture under a random filename so uploads never
    collide, regardless of the user's id or original filename."""
    ext = filename.split('.')[-1] if '.' in filename else 'jpg'
    random_name = f"{uuid.uuid4().hex}.{ext}"
    return os.path.join('profile_pics', random_name)


class User(AbstractUser):
    """Blogeroo author account.

    Extends Django's built-in user so we get battle-tested password
    hashing, auth, and permissions for free, and simply add the extra
    fields Blogeroo needs: a display name and a profile picture.
    Username, email, and password already come from AbstractUser.
    """

    name = models.CharField(max_length=150)
    email = models.EmailField(unique=True)
    profile_pic = models.ImageField(
        upload_to=profile_pic_upload_path, blank=True, null=True
    )

    def __str__(self):
        return self.username
