from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError as DjangoValidationError
from rest_framework import permissions, status
from rest_framework.authtoken.models import Token
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.response import Response
from rest_framework.views import APIView

from .serializers import AccountSerializer, LoginSerializer, SignupSerializer, UserPublicSerializer


class SignupView(APIView):
    """POST /api/auth/signup/  -- create an account and log the user in."""

    permission_classes = [permissions.AllowAny]
    parser_classes = [MultiPartParser, FormParser, JSONParser]

    def post(self, request):
        serializer = SignupSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        token, _ = Token.objects.get_or_create(user=user)
        return Response(
            {
                'token': token.key,
                'user': UserPublicSerializer(user, context={'request': request}).data,
            },
            status=status.HTTP_201_CREATED,
        )


class LoginView(APIView):
    """POST /api/auth/login/  -- exchange username + password for a token."""

    permission_classes = [permissions.AllowAny]

    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data['user']
        token, _ = Token.objects.get_or_create(user=user)
        return Response(
            {
                'token': token.key,
                'user': UserPublicSerializer(user, context={'request': request}).data,
            }
        )


class LogoutView(APIView):
    """POST /api/auth/logout/  -- invalidate the current token."""

    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        Token.objects.filter(user=request.user).delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class AccountView(APIView):
    """GET/PATCH/DELETE /api/auth/me/  -- the logged-in user's Account page."""

    permission_classes = [permissions.IsAuthenticated]
    parser_classes = [MultiPartParser, FormParser, JSONParser]

    def get(self, request):
        return Response(AccountSerializer(request.user, context={'request': request}).data)

    def patch(self, request):
        user = request.user
        data = request.data
        errors = {}

        if 'name' in data and data.get('name') is not None:
            new_name = str(data['name']).strip()
            if not new_name:
                errors['name'] = 'Name cannot be empty.'
            else:
                user.name = new_name

        new_password = data.get('new_password')
        if new_password:
            current_password = data.get('current_password', '')
            if not user.check_password(current_password):
                errors['current_password'] = 'Current password is incorrect.'
            else:
                try:
                    validate_password(new_password, user)
                    user.set_password(new_password)
                except DjangoValidationError as exc:
                    errors['new_password'] = list(exc.messages)

        if 'profile_pic' in data:
            user.profile_pic = data['profile_pic']

        if errors:
            return Response(errors, status=status.HTTP_400_BAD_REQUEST)

        user.save()
        return Response(AccountSerializer(user, context={'request': request}).data)

    def delete(self, request):
        request.user.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)
