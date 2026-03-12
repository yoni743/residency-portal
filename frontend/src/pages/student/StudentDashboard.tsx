import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { UserIcon, DocumentTextIcon, ChatBubbleLeftRightIcon, AcademicCapIcon } from '@heroicons/react/24/outline';

const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleOnboardingClick = () => {
    navigate('/onboarding');
  };

  const handleMessagesClick = () => {
    navigate('/student/messages');
  };

  const handleAnswersClick = () => {
    navigate('/student/answers');
  };

  const handleProfileClick = () => {
    navigate('/student/profile');
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome, {user?.name}!
        </h1>
        <p className="mt-2 text-gray-600">
          Here's your residency program dashboard
        </p>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <UserIcon className="h-8 w-8 text-primary-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Department</p>
              <p className="text-lg font-semibold text-gray-900">{user?.department}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <AcademicCapIcon className="h-8 w-8 text-primary-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Residency Year</p>
              <p className="text-lg font-semibold text-gray-900">Year {user?.year}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <DocumentTextIcon className="h-8 w-8 text-primary-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Onboarding Status</p>
              <p className="text-lg font-semibold text-gray-900">
                {user?.onboarding_completed ? 'Completed' : 'Pending'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">Quick Actions</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {!user?.onboarding_completed && (
              <button
                onClick={handleOnboardingClick}
                className="flex items-center justify-center px-4 py-3 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              >
                <DocumentTextIcon className="h-5 w-5 mr-2" />
                Complete Onboarding
              </button>
            )}

            <button
              onClick={handleMessagesClick}
              className="flex items-center justify-center px-4 py-3 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              <ChatBubbleLeftRightIcon className="h-5 w-5 mr-2" />
              Messages
            </button>

            <button
              onClick={handleAnswersClick}
              className="flex items-center justify-center px-4 py-3 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              <DocumentTextIcon className="h-5 w-5 mr-2" />
              My Answers
            </button>

            <button
              onClick={handleProfileClick}
              className="flex items-center justify-center px-4 py-3 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              <UserIcon className="h-5 w-5 mr-2" />
              Profile
            </button>
          </div>
        </div>
      </div>

      {/* Welcome Message */}
      {!user?.onboarding_completed && (
        <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <div className="flex">
            <div className="flex-shrink-0">
              <AcademicCapIcon className="h-6 w-6 text-yellow-400" />
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-yellow-800">
                Complete Your Onboarding
              </h3>
              <div className="mt-2 text-sm text-yellow-700">
                <p>
                  Welcome to the residency program! Please complete the onboarding survey to help us better support you during your training.
                </p>
              </div>
              <div className="mt-4">
                <button
                  onClick={handleOnboardingClick}
                  className="text-sm font-medium text-yellow-800 underline hover:text-yellow-900"
                >
                  Start Onboarding →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;
