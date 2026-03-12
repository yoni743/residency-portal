import React, { useState, useEffect } from 'react';
import { onboardingService } from '../../services/onboardingService';
import { OnboardingAnswers } from '../../types';
import { DocumentTextIcon, AcademicCapIcon } from '@heroicons/react/24/outline';

const StudentAnswers: React.FC = () => {
  const [onboarding, setOnboarding] = useState<OnboardingAnswers | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchOnboarding();
  }, []);

  const fetchOnboarding = async () => {
    try {
      setLoading(true);
      const response = await onboardingService.getMyOnboarding();
      setOnboarding(response.onboarding);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch onboarding answers');
    } finally {
      setLoading(false);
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

  if (!onboarding) {
    return (
      <div className="p-8">
        <div className="text-center">
          <DocumentTextIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No onboarding answers</h3>
          <p className="mt-1 text-sm text-gray-500">
            You haven't completed the onboarding survey yet.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Onboarding Answers</h1>
        <p className="mt-2 text-gray-600">
          Your responses to the onboarding survey submitted on{' '}
          {new Date(onboarding.created_at).toLocaleDateString()}
        </p>
      </div>

      <div className="space-y-6">
        {/* Basic Information */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
            <AcademicCapIcon className="h-5 w-5 mr-2 text-primary-600" />
            Basic Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-medium text-gray-500">Undergraduate School</p>
              <p className="mt-1 text-sm text-gray-900">{onboarding.undergraduate_school}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Previous Hospital</p>
              <p className="mt-1 text-sm text-gray-900">{onboarding.hospital_from}</p>
            </div>
          </div>
        </div>

        {/* Challenges */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Challenges</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">Financial Challenges</span>
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                onboarding.financial_challenge 
                  ? 'bg-red-100 text-red-800' 
                  : 'bg-green-100 text-green-800'
              }`}>
                {onboarding.financial_challenge ? 'Yes' : 'No'}
              </span>
            </div>
            {onboarding.financial_challenge && onboarding.financial_challenge_text && (
              <div className="ml-4 p-3 bg-gray-50 rounded-md">
                <p className="text-sm text-gray-700">{onboarding.financial_challenge_text}</p>
              </div>
            )}

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">Language Barrier</span>
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                onboarding.language_barrier 
                  ? 'bg-red-100 text-red-800' 
                  : 'bg-green-100 text-green-800'
              }`}>
                {onboarding.language_barrier ? 'Yes' : 'No'}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">Working Environment Challenges</span>
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                onboarding.working_environment 
                  ? 'bg-red-100 text-red-800' 
                  : 'bg-green-100 text-green-800'
              }`}>
                {onboarding.working_environment ? 'Yes' : 'No'}
              </span>
            </div>
          </div>
        </div>

        {/* Learning Experience */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Learning Experience</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">Learning Process Appropriate</span>
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                onboarding.learning_process_appropriate 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-red-100 text-red-800'
              }`}>
                {onboarding.learning_process_appropriate ? 'Yes' : 'No'}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">Problems due to Lack of Prior Information</span>
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                onboarding.prior_information_problem 
                  ? 'bg-red-100 text-red-800' 
                  : 'bg-green-100 text-green-800'
              }`}>
                {onboarding.prior_information_problem ? 'Yes' : 'No'}
              </span>
            </div>
            {onboarding.prior_information_problem && onboarding.prior_information_explanation && (
              <div className="ml-4 p-3 bg-gray-50 rounded-md">
                <p className="text-sm text-gray-700">{onboarding.prior_information_explanation}</p>
              </div>
            )}
          </div>
        </div>

        {/* Housing */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Housing</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">Housing Issues</span>
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                onboarding.housing_issue 
                  ? 'bg-red-100 text-red-800' 
                  : 'bg-green-100 text-green-800'
              }`}>
                {onboarding.housing_issue ? 'Yes' : 'No'}
              </span>
            </div>
            {onboarding.housing_issue && onboarding.housing_preference && (
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-700">Housing Preference:</p>
                <p className="mt-1 text-sm text-gray-900 capitalize">
                  {onboarding.housing_preference.replace('_', ' ')}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Suggestions */}
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">Suggestions for Newcomers</h2>
          <div className="p-4 bg-blue-50 rounded-md">
            <p className="text-sm text-gray-700 whitespace-pre-wrap">{onboarding.suggestions}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentAnswers;
