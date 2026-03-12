import React, { useState, useEffect } from 'react';
import { onboardingService } from '../../services/onboardingService';
import { OnboardingAnswers } from '../../types';
import { DocumentTextIcon, MagnifyingGlassIcon, FunnelIcon, UserIcon } from '@heroicons/react/24/outline';

const AdminOnboarding: React.FC = () => {
  const [onboardingAnswers, setOnboardingAnswers] = useState<OnboardingAnswers[]>([]);
  const [filteredAnswers, setFilteredAnswers] = useState<OnboardingAnswers[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedAnswer, setSelectedAnswer] = useState<OnboardingAnswers | null>(null);

  const departments = [
    'Internal Medicine',
    'Surgery',
    'Pediatrics',
    'Obstetrics & Gynecology',
    'Psychiatry',
    'Anesthesiology',
    'Radiology',
    'Pathology',
    'Emergency Medicine',
    'Family Medicine',
    'Dermatology',
    'Ophthalmology',
    'Orthopedics',
    'Otolaryngology (ENT)',
    'Neurology',
    'Cardiology',
    'Gastroenterology',
    'Nephrology',
    'Pulmonology',
    'Endocrinology',
  ];

  useEffect(() => {
    fetchOnboardingAnswers();
  }, []);

  useEffect(() => {
    filterAnswers();
  }, [onboardingAnswers, searchTerm, selectedDepartment, selectedYear]);

  const fetchOnboardingAnswers = async () => {
    try {
      setLoading(true);
      const response = await onboardingService.getAllOnboarding();
      setOnboardingAnswers(response.onboarding);
      setFilteredAnswers(response.onboarding);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch onboarding answers');
    } finally {
      setLoading(false);
    }
  };

  const filterAnswers = () => {
    let filtered = [...onboardingAnswers];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (answer) =>
          answer.student_id_populated?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          answer.student_id_populated?.email?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Department filter
    if (selectedDepartment) {
      filtered = filtered.filter(
        (answer) => answer.student_id_populated?.department === selectedDepartment
      );
    }

    // Year filter
    if (selectedYear) {
      filtered = filtered.filter(
        (answer) => answer.student_id_populated?.year === parseInt(selectedYear)
      );
    }

    setFilteredAnswers(filtered);
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleDepartmentChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedDepartment(e.target.value);
  };

  const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedYear(e.target.value);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedDepartment('');
    setSelectedYear('');
  };

  const viewAnswerDetails = (answer: OnboardingAnswers) => {
    setSelectedAnswer(answer);
  };

  const closeAnswerDetails = () => {
    setSelectedAnswer(null);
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
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Survey Answers</h1>
        <p className="mt-2 text-gray-600">
          View and analyze student onboarding survey responses
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white shadow rounded-lg p-6 mb-6">
        <div className="flex items-center mb-4">
          <FunnelIcon className="h-5 w-5 text-gray-400 mr-2" />
          <h2 className="text-lg font-medium text-gray-900">Filters</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-1">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search students..."
                value={searchTerm}
                onChange={handleSearch}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
              />
            </div>
          </div>

          <div>
            <select
              value={selectedDepartment}
              onChange={handleDepartmentChange}
              className="block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
            >
              <option value="">All Departments</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          <div>
            <select
              value={selectedYear}
              onChange={handleYearChange}
              className="block w-full px-3 py-2 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
            >
              <option value="">All Years</option>
              {[1, 2, 3, 4, 5, 6, 7].map((year) => (
                <option key={year} value={year}>
                  Year {year}
                </option>
              ))}
            </select>
          </div>

          <div>
            <button
              onClick={clearFilters}
              className="w-full px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              Clear Filters
            </button>
          </div>
        </div>

        <div className="mt-4 text-sm text-gray-500">
          Showing {filteredAnswers.length} of {onboardingAnswers.length} responses
        </div>
      </div>

      {/* Answers Table */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center">
          <DocumentTextIcon className="h-5 w-5 text-gray-400 mr-2" />
          <h2 className="text-lg font-medium text-gray-900">Survey Responses</h2>
        </div>

        {filteredAnswers.length === 0 ? (
          <div className="text-center py-12">
            <DocumentTextIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No responses found</h3>
            <p className="mt-1 text-sm text-gray-500">
              Try adjusting your search or filter criteria
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Student
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Department
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Year
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Challenges
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Submitted
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredAnswers.map((answer) => (
                  <tr key={answer.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <div className="h-10 w-10 rounded-full bg-primary-500 flex items-center justify-center">
                            <span className="text-white font-medium text-sm">
                              {answer.student_id_populated?.name?.charAt(0).toUpperCase()}
                            </span>
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {answer.student_id_populated?.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {answer.student_id_populated?.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {answer.student_id_populated?.department}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        Year {answer.student_id_populated?.year}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex space-x-1">
                        {answer.financial_challenge && (
                          <span className="px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800">
                            Financial
                          </span>
                        )}
                        {answer.language_barrier && (
                          <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800">
                            Language
                          </span>
                        )}
                        {answer.housing_issue && (
                          <span className="px-2 py-1 text-xs font-medium rounded-full bg-purple-100 text-purple-800">
                            Housing
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(answer.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => viewAnswerDetails(answer)}
                        className="text-primary-600 hover:text-primary-900"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Answer Details Modal */}
      {selectedAnswer && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">
                  Survey Response Details
                </h3>
                <button
                  onClick={closeAnswerDetails}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <span className="sr-only">Close</span>
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-4">
                {/* Student Info */}
                <div className="bg-gray-50 p-4 rounded-md">
                  <div className="flex items-center">
                    <UserIcon className="h-5 w-5 text-gray-400 mr-2" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {selectedAnswer.student_id_populated?.name}
                      </p>
                      <p className="text-sm text-gray-500">
                        {selectedAnswer.student_id_populated?.department} - Year {selectedAnswer.student_id_populated?.year}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Basic Info */}
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Basic Information</h4>
                  <div className="bg-gray-50 p-3 rounded-md space-y-2">
                    <p className="text-sm"><strong>Undergraduate School:</strong> {selectedAnswer.undergraduate_school}</p>
                    <p className="text-sm"><strong>Previous Hospital:</strong> {selectedAnswer.hospital_from}</p>
                  </div>
                </div>

                {/* Challenges */}
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Challenges</h4>
                  <div className="bg-gray-50 p-3 rounded-md space-y-2">
                    <p className="text-sm">
                      <strong>Financial Challenges:</strong> {selectedAnswer.financial_challenge ? 'Yes' : 'No'}
                    </p>
                    {selectedAnswer.financial_challenge_text && (
                      <p className="text-sm text-gray-600 ml-4">{selectedAnswer.financial_challenge_text}</p>
                    )}
                    <p className="text-sm">
                      <strong>Language Barrier:</strong> {selectedAnswer.language_barrier ? 'Yes' : 'No'}
                    </p>
                    <p className="text-sm">
                      <strong>Working Environment:</strong> {selectedAnswer.working_environment ? 'Yes' : 'No'}
                    </p>
                  </div>
                </div>

                {/* Learning Experience */}
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Learning Experience</h4>
                  <div className="bg-gray-50 p-3 rounded-md space-y-2">
                    <p className="text-sm">
                      <strong>Learning Process Appropriate:</strong> {selectedAnswer.learning_process_appropriate ? 'Yes' : 'No'}
                    </p>
                    <p className="text-sm">
                      <strong>Prior Information Problems:</strong> {selectedAnswer.prior_information_problem ? 'Yes' : 'No'}
                    </p>
                    {selectedAnswer.prior_information_explanation && (
                      <p className="text-sm text-gray-600 ml-4">{selectedAnswer.prior_information_explanation}</p>
                    )}
                  </div>
                </div>

                {/* Housing */}
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Housing</h4>
                  <div className="bg-gray-50 p-3 rounded-md space-y-2">
                    <p className="text-sm">
                      <strong>Housing Issues:</strong> {selectedAnswer.housing_issue ? 'Yes' : 'No'}
                    </p>
                    {selectedAnswer.housing_preference && (
                      <p className="text-sm">
                        <strong>Preference:</strong> {selectedAnswer.housing_preference.replace('_', ' ')}
                      </p>
                    )}
                  </div>
                </div>

                {/* Suggestions */}
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Suggestions</h4>
                  <div className="bg-blue-50 p-3 rounded-md">
                    <p className="text-sm text-gray-700 whitespace-pre-wrap">{selectedAnswer.suggestions}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  onClick={closeAnswerDetails}
                  className="px-4 py-2 bg-primary-600 text-white text-base font-medium rounded-md shadow-sm hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOnboarding;
