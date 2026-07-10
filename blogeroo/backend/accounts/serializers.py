from django.contrib.auth import authenticate
from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers

from .models import User


class UserPublicSerializer(serializers.ModelSerializer):
    """The minimal, safe-to-share view of a user: used as the 'author' on
    blogs and comments, and on the author page."""

    profile_pic = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ['id', 'name', 'username', 'profile_pic']

    def get_profile_pic(self, obj):
        request = self.context.get('request')
        if obj.profile_pic and hasattr(obj.profile_pic, 'url'):
            url = obj.profile_pic.url
            return request.build_absolute_uri(url) if request else url
        return None


class SignupSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, validators=[validate_password])

    class Meta:
        model = User
        fields = ['id', 'name', 'username', 'email', 'password', 'profile_pic']
        extra_kwargs = {'profile_pic': {'required': False}}

    def validate_username(self, value):
        if User.objects.filter(username__iexact=value).exists():
            raise serializers.ValidationError('This username is already taken.')
        return value

    def validate_email(self, value):
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError('This email is already registered.')
        return value

    def validate_name(self, value):
        if not value.strip():
            raise serializers.ValidationError('Please enter your name.')
        return value

    def create(self, validated_data):
        password = validated_data.pop('password')
        user = User(**validated_data)
        user.set_password(password)
        user.save()
        return user


class LoginSerializer(serializers.Serializer):
    username = serializers.CharField()
    password = serializers.CharField(write_only=True)

    def validate(self, data):
        user = authenticate(username=data.get('username'), password=data.get('password'))
        if not user:
            raise serializers.ValidationError('Invalid username or password.')
        data['user'] = user
        return data


class AccountSerializer(serializers.ModelSerializer):
    """Used to render the logged-in user's own Account page. Username and
    email are read-only here (per the spec, username cannot be edited)."""

    profile_pic = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ['id', 'name', 'username', 'email', 'profile_pic']
        read_only_fields = ['username', 'email']

    def get_profile_pic(self, obj):
        request = self.context.get('request')
        if obj.profile_pic and hasattr(obj.profile_pic, 'url'):
            url = obj.profile_pic.url
            return request.build_absolute_uri(url) if request else url
        return None
