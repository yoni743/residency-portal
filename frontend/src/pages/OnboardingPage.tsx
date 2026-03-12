import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { onboardingService } from '../services/onboardingService';
import { OnboardingData } from '../types';
import { AcademicCapIcon, CheckCircleIcon } from '@heroicons/react/24/outline';

const OnboardingPage: React.FC = () => {
  const [formData, setFormData] = useState<OnboardingData>({
    undergraduate_school: '',
    hospital_from: '',
    financial_challenge: false,
    financial_challenge_text: '',
    language_barrier: false,
    working_environment: false,
    learning_process_appropriate: false,
    prior_information_problem: false,
    prior_information_explanation: '',
    housing_issue: false,
    housing_preference: 'look_by_myself',
    suggestions: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.onboarding_completed) {
      navigate('/student/dashboard');
    }
  }, [user, navigate]);

  const validateForm = () => {
    const newErrors: string[] = [];

    if (!formData.undergraduate_school.trim()) {
      newErrors.push('Undergraduate school is required');
    }

    if (!formData.hospital_from.trim()) {
      newErrors.push('Previous hospital is required');
    }

    if (formData.financial_challenge && !formData.financial_challenge_text?.trim()) {
      newErrors.push('Please provide details about financial challenges');
    }

    if (formData.prior_information_problem && !formData.prior_information_explanation?.trim()) {
      newErrors.push('Please provide explanation about prior information problems');
    }

    if (formData.housing_issue && !formData.housing_preference) {
      newErrors.push('Please select your housing preference');
    }

    if (!formData.suggestions.trim()) {
      newErrors.push('Suggestions are required');
    }

    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      await onboardingService.submitOnboarding(formData);
      setIsSubmitted(true);
      
      // Redirect after 3 seconds
      setTimeout(() => {
        navigate('/student/dashboard');
      }, 3000);
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || 'Failed to submit onboarding';
      setErrors([errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full text-center">
          <div className="flex justify-center">
            <CheckCircleIcon className="h-16 w-16 text-green-500" />
          </div>
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            Onboarding Complete!
          </h2>
          <p className="mt-2 text-gray-600">
            Thank you for completing the onboarding survey. You will be redirected to your dashboard shortly.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex justify-center">
            <AcademicCapIcon className="h-12 w-12 text-primary-600" />
          </div>
          <h1 className="mt-6 text-3xl font-extrabold text-gray-900">
            Welcome to the Residency Program
          </h1>
          <p className="mt-2 text-gray-600">
            Please complete this one-time onboarding survey to help us better support you.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {errors.length > 0 && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md">
              {errors.map((error, index) => (
                <p key={index}>{error}</p>
              ))}
            </div>
          )}

          {/* Basic Information */}
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Basic Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Undergraduate School
                </label>
                <input
                  type="text"
                  name="undergraduate_school"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  value={formData.undergraduate_school}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Previous Hospital
                </label>
                <input
                  type="text"
                  name="hospital_from"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                  value={formData.hospital_from}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          {/* Challenges */}
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Challenges</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-gray-700">
                  Do you face financial challenges?
                </label>
                <input
                  type="checkbox"
                  name="financial_challenge"
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  checked={formData.financial_challenge}
                  onChange={handleChange}
                />
              </div>
              {formData.financial_challenge && (
                <div>
                  <textarea
                    name="financial_challenge_text"
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                    placeholder="Please describe your financial challenges..."
                    value={formData.financial_challenge_text}
                    onChange={handleChange}
                  />
                </div>
              )}

              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-gray-700">
                  Do you face language barriers?
                </label>
                <input
                  type="checkbox"
                  name="language_barrier"
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  checked={formData.language_barrier}
                  onChange={handleChange}
                />
              </div>

              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-gray-700">
                  Do you face working environment challenges?
                </label>
                <input
                  type="checkbox"
                  name="working_environment"
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  checked={formData.working_environment}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          {/* Learning Experience */}
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Learning Experience</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-gray-700">
                  Is the learning process appropriate?
                </label>
                <input
                  type="checkbox"
                  name="learning_process_appropriate"
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  checked={formData.learning_process_appropriate}
                  onChange={handleChange}
                />
              </div>

              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-gray-700">
                  Did you encounter problems due to lack of prior information?
                </label>
                <input
                  type="checkbox"
                  name="prior_information_problem"
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  checked={formData.prior_information_problem}
                  onChange={handleChange}
                />
              </div>
              {formData.prior_information_problem && (
                <div>
                  <textarea
                    name="prior_information_explanation"
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                    placeholder="Please explain what information was missing..."
                    value={formData.prior_information_explanation}
                    onChange={handleChange}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Housing */}
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Housing</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-gray-700">
                  Do you encounter housing issues?
                </label>
                <input
                  type="checkbox"
                  name="housing_issue"
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  checked={formData.housing_issue}
                  onChange={handleChange}
                />
              </div>
              {formData.housing_issue && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Housing Preference
                  </label>
                  <select
                    name="housing_preference"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                    value={formData.housing_preference}
                    onChange={handleChange}
                  >
                    <option value="look_by_myself">Look by myself</option>
                    <option value="need_assistance">Need assistance</option>
                  </select>
                </div>
              )}
            </div>
          </div>

          {/* Suggestions */}
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4">Suggestions</h2>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                What do you suggest for newcomers?
              </label>
              <textarea
                name="suggestions"
                rows={5}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                placeholder="Share your suggestions and advice for new residency students..."
                value={formData.suggestions}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                'Submit Onboarding'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OnboardingPage;
