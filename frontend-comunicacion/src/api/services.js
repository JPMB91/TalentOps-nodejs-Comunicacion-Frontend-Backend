import apiClient from './axiosConfig';

// auth
export const authService = {
  login: async (username, password) => {
    const response = await apiClient.post('/auth/login', {
      username,
      password
    });
    return response; 
  },

  logout: () => {
    localStorage.removeItem('authToken');
  }
};

// posts
export const postService = {
  getPosts: async (params = {}) => {
    const response = await apiClient.get('/api/posts', { params });
    return response; 
  },

  getPostById: async (id) => {
    const response = await apiClient.get(`/api/posts/${id}`);
    return response; 
  },

  toggleLike: async (postId) => {
    const response = await apiClient.post(`/api/posts/${postId}/like`);
    return response; 
  }
};