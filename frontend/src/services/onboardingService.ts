import api from './api';
import { OnboardingData, OnboardingAnswers } from '../types';

export const onboardingService = {
  // Submit onboarding
  submitOnboarding: async (data: OnboardingData): Promise<{ onboarding: OnboardingAnswers }> => {
    const response = await api.post('/onboarding/submit', data);
    return response.data;
  },

  // Get my onboarding answers
  getMyOnboarding: async (): Promise<{ onboarding: OnboardingAnswers }> => {
    const response = await api.get('/onboarding/my-answers');
    return response.data;
  },

  // Get student onboarding (admin only)
  getStudentOnboarding: async (studentId: string): Promise<{ onboarding: OnboardingAnswers }> => {
    const response = await api.get(`/onboarding/student/${studentId}`);
    return response.data;
  },

  // Get all onboarding answers (admin only)
  getAllOnboarding: async (params?: { department?: string; year?: number }): Promise<{ onboarding: OnboardingAnswers[] }> => {
    const response = await api.get('/onboarding/all', { params });
    return response.data;
  },

  // Get onboarding statistics (admin only)
  getOnboardingStats: async () => {
    const response = await api.get('/onboarding/stats');
    return response.data;
  },
};
