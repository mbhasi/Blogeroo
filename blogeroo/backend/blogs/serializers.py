from rest_framework import serializers

from accounts.serializers import UserPublicSerializer

from .models import Blog, Comment


class BlogListSerializer(serializers.ModelSerializer):
    """Used for the dashboard, home search dropdown, and author page --
    anywhere we only need the title + date + author, not the full text."""

    author = UserPublicSerializer(read_only=True)

    class Meta:
        model = Blog
        fields = ['id', 'title', 'created_at', 'updated_at', 'author']


class CommentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Comment
        fields = ['id', 'commenter_name', 'text', 'created_at']
        read_only_fields = ['id', 'created_at']

    def validate_text(self, value):
        if not value.strip():
            raise serializers.ValidationError('Comment cannot be empty.')
        return value


class BlogDetailSerializer(serializers.ModelSerializer):
    """The full blog page: title, author, date, body text, and comments."""

    author = UserPublicSerializer(read_only=True)
    comments = CommentSerializer(many=True, read_only=True)

    class Meta:
        model = Blog
        fields = ['id', 'title', 'content', 'created_at', 'updated_at', 'author', 'comments']


class BlogWriteSerializer(serializers.ModelSerializer):
    """Used for both creating and editing a blog -- only title and content
    are ever settable by the author; author/date are assigned by the view."""

    class Meta:
        model = Blog
        fields = ['id', 'title', 'content']

    def validate_title(self, value):
        if not value.strip():
            raise serializers.ValidationError('Please give your blog a title.')
        return value

    def validate_content(self, value):
        if not value.strip():
            raise serializers.ValidationError('Your blog needs some content.')
        return value
