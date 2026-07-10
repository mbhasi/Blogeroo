from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView

from accounts.models import User
from accounts.serializers import UserPublicSerializer

from .models import Blog, Comment
from .permissions import IsAuthorOrReadOnly
from .serializers import BlogDetailSerializer, BlogListSerializer, BlogWriteSerializer, CommentSerializer


class BlogListCreateView(generics.ListCreateAPIView):
    """
    GET  /api/blogs/                -> every blog (title, date, author),
                                        used by the home page + header search
    GET  /api/blogs/?search=foo      -> title-only search, for the AJAX
                                        dropdown (optionally &limit=8)
    POST /api/blogs/                 -> create a new blog (must be logged in)
    """

    def get_permissions(self):
        if self.request.method == 'POST':
            return [permissions.IsAuthenticated()]
        return [permissions.AllowAny()]

    def get_serializer_class(self):
        return BlogWriteSerializer if self.request.method == 'POST' else BlogListSerializer

    def get_queryset(self):
        queryset = Blog.objects.select_related('author').all()
        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(title__icontains=search)
        limit = self.request.query_params.get('limit')
        if limit:
            try:
                queryset = queryset[: int(limit)]
            except ValueError:
                pass
        return queryset

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        blog = serializer.save(author=request.user)
        return Response(
            BlogDetailSerializer(blog, context={'request': request}).data,
            status=status.HTTP_201_CREATED,
        )


class MyBlogsView(generics.ListAPIView):
    """GET /api/blogs/mine/ -- the logged-in author's own blogs, for the
    'Your Blogs' section of the dashboard."""

    serializer_class = BlogListSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Blog.objects.filter(author=self.request.user)


class BlogDetailView(generics.RetrieveUpdateDestroyAPIView):
    """GET/PATCH/DELETE /api/blogs/<id>/ -- the individual blog page, and
    edit/delete for its author."""

    queryset = Blog.objects.select_related('author').prefetch_related('comments')
    permission_classes = [IsAuthorOrReadOnly]

    def get_serializer_class(self):
        if self.request.method in ('PUT', 'PATCH'):
            return BlogWriteSerializer
        return BlogDetailSerializer

    def update(self, request, *args, **kwargs):
        instance = self.get_object()
        serializer = self.get_serializer(instance, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(BlogDetailSerializer(instance, context={'request': request}).data)


class AuthorPageView(APIView):
    """GET /api/authors/<username>/ -- an author's profile plus every blog
    title + date they've published."""

    permission_classes = [permissions.AllowAny]

    def get(self, request, username):
        try:
            author = User.objects.get(username=username)
        except User.DoesNotExist:
            return Response({'detail': 'Author not found.'}, status=status.HTTP_404_NOT_FOUND)

        blogs = Blog.objects.filter(author=author).select_related('author')
        return Response(
            {
                'author': UserPublicSerializer(author, context={'request': request}).data,
                'blogs': BlogListSerializer(blogs, many=True, context={'request': request}).data,
            }
        )


class CommentListCreateView(generics.ListCreateAPIView):
    """GET/POST /api/blogs/<blog_id>/comments/ -- anyone (logged in or not)
    can read and add comments."""

    serializer_class = CommentSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        return Comment.objects.filter(blog_id=self.kwargs['blog_id'])

    def create(self, request, *args, **kwargs):
        try:
            blog = Blog.objects.get(id=self.kwargs['blog_id'])
        except Blog.DoesNotExist:
            return Response({'detail': 'Blog not found.'}, status=status.HTTP_404_NOT_FOUND)

        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)

        user = request.user if request.user.is_authenticated else None
        commenter_name = request.data.get('commenter_name')
        if user:
            commenter_name = user.name
        elif not commenter_name or not str(commenter_name).strip():
            commenter_name = 'Anonymous'

        serializer.save(blog=blog, user=user, commenter_name=commenter_name)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
