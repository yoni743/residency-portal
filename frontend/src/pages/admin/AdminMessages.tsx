import React, { useState, useEffect } from 'react';
import { messageService } from '../../services/messageService';
import { Conversation, Message } from '../../types';
import { ChatBubbleLeftRightIcon, PaperAirplaneIcon, UsersIcon } from '@heroicons/react/24/outline';

const AdminMessages: React.FC = () => {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [sendingMessage, setSendingMessage] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [messagingUsers, setMessagingUsers] = useState<any[]>([]);
  const [showNewConversation, setShowNewConversation] = useState(false);

  useEffect(() => {
    fetchConversations();
    fetchMessagingUsers();
  }, []);

  useEffect(() => {
    if (selectedConversation) {
      fetchMessages(selectedConversation._id);
    }
  }, [selectedConversation]);

  const fetchConversations = async () => {
    try {
      setLoading(true);
      const response = await messageService.getConversations();
      setConversations(response.conversations);
      if (response.conversations.length > 0 && !selectedConversation) {
        setSelectedConversation(response.conversations[0]);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch conversations');
    } finally {
      setLoading(false);
    }
  };

  const fetchMessagingUsers = async () => {
    try {
      const response = await messageService.getMessagingUsers();
      setMessagingUsers(response.users);
    } catch (err: any) {
      console.error('Failed to fetch messaging users:', err);
    }
  };

  const fetchMessages = async (userId: string) => {
    try {
      const response = await messageService.getMessages(userId);
      setMessages(response.messages);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch messages');
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedConversation) return;

    try {
      setSendingMessage(true);
      await messageService.sendMessage({
        receiver_id: selectedConversation._id,
        message: newMessage.trim(),
      });

      setNewMessage('');
      // Refresh messages
      fetchMessages(selectedConversation._id);
      // Refresh conversations to update last message
      fetchConversations();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to send message');
    } finally {
      setSendingMessage(false);
    }
  };

  const startNewConversation = async (user: any) => {
    const newConversation: Conversation = {
      _id: user.id,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        department: user.department,
        year: user.year,
      },
      lastMessage: '',
      lastMessageTime: new Date().toISOString(),
      unreadCount: 0,
    };
    setSelectedConversation(newConversation);
    setShowNewConversation(false);
    setMessages([]);
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString();
    }
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8">
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 h-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Messages</h1>
        <p className="mt-2 text-gray-600">
          Communicate with residency students
        </p>
      </div>

      <div className="bg-white shadow rounded-lg h-[calc(100vh-16rem)]">
        <div className="flex h-full">
          {/* Conversations List */}
          <div className="w-80 border-r border-gray-200">
            <div className="p-4 border-b border-gray-200 flex justify-between items-center">
              <h2 className="text-lg font-medium text-gray-900">Conversations</h2>
              <button
                onClick={() => setShowNewConversation(!showNewConversation)}
                className="px-3 py-1 text-sm bg-primary-600 text-white rounded-md hover:bg-primary-700"
              >
                New Chat
              </button>
            </div>

            {/* New Conversation Dropdown */}
            {showNewConversation && (
              <div className="p-4 border-b border-gray-200 bg-gray-50">
                <h3 className="text-sm font-medium text-gray-700 mb-2">Start a conversation</h3>
                <div className="max-h-48 overflow-y-auto">
                  {messagingUsers.map((user) => (
                    <button
                      key={user.id}
                      onClick={() => startNewConversation(user)}
                      className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md"
                    >
                      <div className="font-medium">{user.name}</div>
                      <div className="text-xs text-gray-500">
                        {user.department} - Year {user.year}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="overflow-y-auto h-[calc(100%-8rem)]">
              {conversations.length === 0 ? (
                <div className="p-4 text-center text-gray-500">
                  <ChatBubbleLeftRightIcon className="mx-auto h-12 w-12 text-gray-400" />
                  <p className="mt-2">No conversations yet</p>
                  <p className="text-sm">Start a new conversation with a student</p>
                </div>
              ) : (
                conversations.map((conversation) => (
                  <div
                    key={conversation._id}
                    onClick={() => setSelectedConversation(conversation)}
                    className={`p-4 border-b border-gray-200 cursor-pointer hover:bg-gray-50 ${
                      selectedConversation?._id === conversation._id ? 'bg-primary-50' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {conversation.user.name}
                        </p>
                        <p className="text-sm text-gray-500 truncate">
                          {conversation.lastMessage}
                        </p>
                        <p className="text-xs text-gray-400">
                          {conversation.user.department} - Year {conversation.user.year}
                        </p>
                      </div>
                      <div className="ml-2 flex-shrink-0">
                        <div className="text-xs text-gray-500">
                          {formatDate(conversation.lastMessageTime)}
                        </div>
                        {conversation.unreadCount > 0 && (
                          <div className="mt-1">
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                              {conversation.unreadCount}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 flex flex-col">
            {selectedConversation ? (
              <>
                {/* Header */}
                <div className="p-4 border-b border-gray-200">
                  <h3 className="text-lg font-medium text-gray-900">
                    {selectedConversation.user.name}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {selectedConversation.user.email} • {selectedConversation.user.department} - Year {selectedConversation.user.year}
                  </p>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${
                        message.sender_id.role === 'admin' ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <div
                        className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                          message.sender_id.role === 'admin'
                            ? 'bg-primary-600 text-white'
                            : 'bg-gray-100 text-gray-900'
                        }`}
                      >
                        <p className="text-sm">{message.message}</p>
                        <p
                          className={`text-xs mt-1 ${
                            message.sender_id.role === 'admin'
                              ? 'text-primary-200'
                              : 'text-gray-500'
                          }`}
                        >
                          {formatTime(message.timestamp)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Message Input */}
                <div className="p-4 border-t border-gray-200">
                  <form onSubmit={handleSendMessage} className="flex space-x-2">
                    <input
                      type="text"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Type your message..."
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                      disabled={sendingMessage}
                    />
                    <button
                      type="submit"
                      disabled={sendingMessage || !newMessage.trim()}
                      className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {sendingMessage ? (
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      ) : (
                        <PaperAirplaneIcon className="h-5 w-5" />
                      )}
                    </button>
                  </form>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <UsersIcon className="mx-auto h-12 w-12 text-gray-400" />
                  <p className="mt-2 text-gray-500">Select a conversation to start messaging</p>
                  <p className="text-sm text-gray-400">Or start a new conversation with a student</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminMessages;
