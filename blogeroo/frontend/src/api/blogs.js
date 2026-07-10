import api from './axiosConfig';

export const getBlogs = (params) => api.get('/blogs/', { params });
export const getMyBlogs = () => api.get('/blogs/mine/');
export const getBlog = (id) => api.get(`/blogs/${id}/`);
export const createBlog = (data) => api.post('/blogs/', data);
export const updateBlog = (id, data) => api.patch(`/blogs/${id}/`, data);
export const deleteBlog = (id) => api.delete(`/blogs/${id}/`);
export const getAuthorPage = (username) => api.get(`/authors/${username}/`);
export const getComments = (blogId) => api.get(`/blogs/${blogId}/comments/`);
export const addComment = (blogId, data) => api.post(`/blogs/${blogId}/comments/`, data);
