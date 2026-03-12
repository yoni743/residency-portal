import React, { useState, useEffect } from 'react';
import { userService } from '../../services/userService';
import { onboardingService } from '../../services/onboardingService';
import { ChartBarIcon, UsersIcon, DocumentTextIcon, AcademicCapIcon } from '@heroicons/react/24/outline';

const AdminStats: React.FC = () => {
  const [studentStats, setStudentStats] = useState<any>(null);
  const [onboardingStats, setOnboardingStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const [studentRes, onboardingRes] = await Promise.all([
        userService.getStudentStats(),
        onboardingService.getOnboardingStats(),
      ]);
      setStudentStats(studentRes);
      setOnboardingStats(onboardingRes);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch statistics');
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

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Statistics</h1>
        <p className="mt-2 text-gray-600">
          Detailed analytics and insights about the residency program
        </p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <UsersIcon className="h-8 w-8 text-primary-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Total Students</p>
              <p className="text-2xl font-semibold text-gray-900">{studentStats?.totalStudents || 0}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <DocumentTextIcon className="h-8 w-8 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Survey Responses</p>
              <p className="text-2xl font-semibold text-gray-900">{onboardingStats?.total || 0}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <AcademicCapIcon className="h-8 w-8 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Completion Rate</p>
              <p className="text-2xl font-semibold text-gray-900">
                {studentStats?.totalStudents > 0
                  ? Math.round((studentStats.completedOnboarding / studentStats.totalStudents) * 100)
                  : 0}%
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <ChartBarIcon className="h-8 w-8 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">Pending Onboarding</p>
              <p className="text-2xl font-semibold text-gray-900">{studentStats?.pendingOnboarding || 0}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Challenges Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">Challenges Analysis</h2>
            <p className="text-sm text-gray-500">Number of students facing each challenge</p>
          </div>
          <div className="p-6">
            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Financial Challenges</span>
                  <span className="text-sm text-gray-900">
                    {onboardingStats?.challenges.financial || 0} students
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-red-500 h-3 rounded-full transition-all duration-300"
                    style={{
                      width: `${onboardingStats?.total > 0 ? (onboardingStats.challenges.financial / onboardingStats.total) * 100 : 0}%`,
                    }}
                  ></div>
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {onboardingStats?.total > 0 ? Math.round((onboardingStats.challenges.financial / onboardingStats.total) * 100) : 0}% of respondents
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Language Barriers</span>
                  <span className="text-sm text-gray-900">
                    {onboardingStats?.challenges.language || 0} students
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-yellow-500 h-3 rounded-full transition-all duration-300"
                    style={{
                      width: `${onboardingStats?.total > 0 ? (onboardingStats.challenges.language / onboardingStats.total) * 100 : 0}%`,
                    }}
                  ></div>
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {onboardingStats?.total > 0 ? Math.round((onboardingStats.challenges.language / onboardingStats.total) * 100) : 0}% of respondents
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Working Environment Issues</span>
                  <span className="text-sm text-gray-900">
                    {onboardingStats?.challenges.working_environment || 0} students
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-orange-500 h-3 rounded-full transition-all duration-300"
                    style={{
                      width: `${onboardingStats?.total > 0 ? (onboardingStats.challenges.working_environment / onboardingStats.total) * 100 : 0}%`,
                    }}
                  ></div>
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {onboardingStats?.total > 0 ? Math.round((onboardingStats.challenges.working_environment / onboardingStats.total) * 100) : 0}% of respondents
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Housing Issues</span>
                  <span className="text-sm text-gray-900">
                    {onboardingStats?.challenges.housing || 0} students
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-purple-500 h-3 rounded-full transition-all duration-300"
                    style={{
                      width: `${onboardingStats?.total > 0 ? (onboardingStats.challenges.housing / onboardingStats.total) * 100 : 0}%`,
                    }}
                  ></div>
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {onboardingStats?.total > 0 ? Math.round((onboardingStats.challenges.housing / onboardingStats.total) * 100) : 0}% of respondents
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Learning Experience Analysis */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">Learning Experience</h2>
            <p className="text-sm text-gray-500">Student feedback on the learning process</p>
          </div>
          <div className="p-6">
            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Appropriate Learning Process</span>
                  <span className="text-sm text-gray-900">
                    {onboardingStats?.learning.appropriate || 0} students
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-green-500 h-3 rounded-full transition-all duration-300"
                    style={{
                      width: `${onboardingStats?.total > 0 ? (onboardingStats.learning.appropriate / onboardingStats.total) * 100 : 0}%`,
                    }}
                  ></div>
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {onboardingStats?.total > 0 ? Math.round((onboardingStats.learning.appropriate / onboardingStats.total) * 100) : 0}% of respondents
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Prior Information Problems</span>
                  <span className="text-sm text-gray-900">
                    {onboardingStats?.learning.prior_info_problem || 0} students
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-red-500 h-3 rounded-full transition-all duration-300"
                    style={{
                      width: `${onboardingStats?.total > 0 ? (onboardingStats.learning.prior_info_problem / onboardingStats.total) * 100 : 0}%`,
                    }}
                  ></div>
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  {onboardingStats?.total > 0 ? Math.round((onboardingStats.learning.prior_info_problem / onboardingStats.total) * 100) : 0}% of respondents
                </div>
              </div>
            </div>

            {/* Housing Preferences */}
            {onboardingStats?.housing_preferences && onboardingStats.housing_preferences.length > 0 && (
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="text-sm font-medium text-gray-700 mb-4">Housing Preferences</h3>
                <div className="space-y-3">
                  {onboardingStats.housing_preferences.map((pref: any) => (
                    <div key={pref._id} className="flex justify-between items-center">
                      <span className="text-sm text-gray-600 capitalize">
                        {pref._id.replace('_', ' ')}
                      </span>
                      <span className="text-sm font-medium text-gray-900">{pref.count} students</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Department and Year Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Department Distribution */}
        {studentStats?.departmentStats && studentStats.departmentStats.length > 0 && (
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900">Department Distribution</h2>
              <p className="text-sm text-gray-500">Students by department</p>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                {studentStats.departmentStats.map((dept: any) => (
                  <div key={dept._id} className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-gray-700">{dept._id}</span>
                        <span className="text-sm text-gray-900">{dept.count}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-primary-500 h-2 rounded-full transition-all duration-300"
                          style={{
                            width: `${studentStats.totalStudents > 0 ? (dept.count / studentStats.totalStudents) * 100 : 0}%`,
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Year Distribution */}
        {studentStats?.yearStats && studentStats.yearStats.length > 0 && (
          <div className="bg-white rounded-lg shadow">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900">Year Distribution</h2>
              <p className="text-sm text-gray-500">Students by residency year</p>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                {studentStats.yearStats.map((year: any) => (
                  <div key={year._id} className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-gray-700">Year {year._id}</span>
                        <span className="text-sm text-gray-900">{year.count}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-500 h-2 rounded-full transition-all duration-300"
                          style={{
                            width: `${studentStats.totalStudents > 0 ? (year.count / studentStats.totalStudents) * 100 : 0}%`,
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminStats;
