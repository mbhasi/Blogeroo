from django.urls import path

from .views import AuthorPageView, BlogDetailView, BlogListCreateView, CommentListCreateView, MyBlogsView

urlpatterns = [
    path('blogs/', BlogListCreateView.as_view(), name='blog-list-create'),
    path('blogs/mine/', MyBlogsView.as_view(), name='my-blogs'),
    path('blogs/<int:pk>/', BlogDetailView.as_view(), name='blog-detail'),
    path('blogs/<int:blog_id>/comments/', CommentListCreateView.as_view(), name='blog-comments'),
    path('authors/<str:username>/', AuthorPageView.as_view(), name='author-page'),
]
