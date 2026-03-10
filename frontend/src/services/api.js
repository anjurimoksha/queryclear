import axios from 'axios';

export const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

api.interceptors.request.use(
    (config) => {
        const userString = localStorage.getItem('user');
        const storedToken = localStorage.getItem('token');

        if (userString) {
            try {
                const user = JSON.parse(userString);
                if (user && user.token) {
                    config.headers.Authorization = `Bearer ${user.token}`;
                }
            } catch (error) {
                // Ignore JSON parse errors and fall back to token below
            }
        }

        if (!config.headers.Authorization && storedToken) {
            config.headers.Authorization = `Bearer ${storedToken}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

export const authAPI = {
    register: (data) => api.post('/auth/register', data),
    login: (data) => api.post('/auth/login', data),
};

export const queryAPI = {
    getAllQueries: () => api.get('/queries'),
    getQueryById: (id) => api.get(`/queries/${id}`),
    createQuery: (data) => api.post('/queries', data),
    updateQuery: (id, data) => api.put(`/queries/${id}`, data),
    deleteQuery: (id) => api.delete(`/queries/${id}`),
    searchQueries: (params) => api.get('/queries/search', { params }),
    getUserQueries: (username) => api.get(`/queries/user/${username}`),
    upvoteQuery: (id) => api.post(`/queries/${id}/upvote`),
    markAsResolved: (id) => api.post(`/queries/${id}/resolve`),
};

export const answerAPI = {
    getAnswersByQuery: (queryId) => api.get(`/queries/${queryId}/answers`),
    createAnswer: (queryId, content) => api.post(`/queries/${queryId}/answers`, { content }),
    upvoteAnswer: (queryId, answerId) => api.post(`/queries/${queryId}/answers/${answerId}/upvote`),
};

export const analyticsAPI = {
    getDashboard: () => api.get('/analytics/dashboard'),
    getTrends: () => api.get('/analytics/trends'),
};

export const realtimeAPI = {
    subscribeToQueryStream: () => new EventSource(`${API_BASE_URL}/queries/stream`),
    subscribeToAnswerStream: (queryId) =>
        new EventSource(`${API_BASE_URL}/queries/${encodeURIComponent(queryId)}/answers/stream`),
};

export default api;