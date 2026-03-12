import api from './api';
import { User } from '../types';

export const userService = {
  // Get all students (admin only)
  getAllStudents: async (params?: { department?: string; year?: number; search?: string }): Promise<{ students: User[] }> => {
    const response = await api.get('/users/students', { params });
    return response.data;
  },

  // Get student by ID (admin only)
  getStudentById: async (id: string): Promise<{ student: User }> => {
    const response = await api.get(`/users/students/${id}`);
    return response.data;
  },

  // Update profile
  updateProfile: async (data: { name?: string; department?: string; year?: number }): Promise<{ message: string; user: User }> => {
    const response = await api.put('/users/profile', data);
    return response.data;
  },

  // Get student statistics (admin only)
  getStudentStats: async () => {
    const response = await api.get('/users/stats');
    return response.data;
  },
};
