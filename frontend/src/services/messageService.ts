import api from './api';
import { SendMessageData, Message, Conversation } from '../types';

export const messageService = {
  // Send message
  sendMessage: async (data: SendMessageData): Promise<{ message: Message; data: Message }> => {
    const response = await api.post('/messages/send', data);
    return response.data;
  },

  // Get conversations
  getConversations: async (): Promise<{ conversations: Conversation[] }> => {
    const response = await api.get('/messages/conversations');
    return response.data;
  },

  // Get messages with specific user
  getMessages: async (userId: string): Promise<{ messages: Message[] }> => {
    const response = await api.get(`/messages/${userId}`);
    return response.data;
  },

  // Get all users for messaging (admin only)
  getMessagingUsers: async (): Promise<{ users: any[] }> => {
    const response = await api.get('/messages/users');
    return response.data;
  },

  // Get unread message count
  getUnreadCount: async (): Promise<{ unreadCount: number }> => {
    const response = await api.get('/messages/unread-count');
    return response.data;
  },
};
