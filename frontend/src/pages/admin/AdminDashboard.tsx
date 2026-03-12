import React, { useState, useEffect } from 'react';
import { userService } from '../../services/userService';
import { onboardingService } from '../../services/onboardingService';
import { UsersIcon, DocumentTextIcon, ChartBarIcon, AcademicCapIcon } from '@heroicons/react/24/outline';

interface Stats {
  totalStudents: number;
  completedOnboarding: number;
  pendingOnboarding: number;
  challenges: {
    financial: number;
    language: number;
    working_environment: number;
    housing: number;
  };
  learning: {
    appropriate: number;
    prior_info_problem: number;
  };
}

const AdminDashboard: React.FC = () => {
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
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="mt-2 text-gray-600">
          Overview of the residency program and student statistics
        </p>
      </div>

      {/* Stats Grid */}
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
              <p className="text-sm font-medium text-gray-500">Completed Onboarding</p>
              <p className="text-2xl font-semibold text-gray-900">{studentStats?.completedOnboarding || 0}</p>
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
      </div>

      {/* Challenges Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">Student Challenges</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Financial Challenges</span>
                <div className="flex items-center">
                  <div className="w-32 bg-gray-200 rounded-full h-2 mr-3">
                    <div
                      className="bg-red-500 h-2 rounded-full"
                      style={{
                        width: `${onboardingStats?.total > 0 ? (onboardingStats.challenges.financial / onboardingStats.total) * 100 : 0}%`,
                      }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-900">{onboardingStats?.challenges.financial || 0}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Language Barriers</span>
                <div className="flex items-center">
                  <div className="w-32 bg-gray-200 rounded-full h-2 mr-3">
                    <div
                      className="bg-yellow-500 h-2 rounded-full"
                      style={{
                        width: `${onboardingStats?.total > 0 ? (onboardingStats.challenges.language / onboardingStats.total) * 100 : 0}%`,
                      }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-900">{onboardingStats?.challenges.language || 0}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Working Environment Issues</span>
                <div className="flex items-center">
                  <div className="w-32 bg-gray-200 rounded-full h-2 mr-3">
                    <div
                      className="bg-orange-500 h-2 rounded-full"
                      style={{
                        width: `${onboardingStats?.total > 0 ? (onboardingStats.challenges.working_environment / onboardingStats.total) * 100 : 0}%`,
                      }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-900">{onboardingStats?.challenges.working_environment || 0}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Housing Issues</span>
                <div className="flex items-center">
                  <div className="w-32 bg-gray-200 rounded-full h-2 mr-3">
                    <div
                      className="bg-purple-500 h-2 rounded-full"
                      style={{
                        width: `${onboardingStats?.total > 0 ? (onboardingStats.challenges.housing / onboardingStats.total) * 100 : 0}%`,
                      }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-900">{onboardingStats?.challenges.housing || 0}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Learning Experience */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">Learning Experience</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Appropriate Learning Process</span>
                <div className="flex items-center">
                  <div className="w-32 bg-gray-200 rounded-full h-2 mr-3">
                    <div
                      className="bg-green-500 h-2 rounded-full"
                      style={{
                        width: `${onboardingStats?.total > 0 ? (onboardingStats.learning.appropriate / onboardingStats.total) * 100 : 0}%`,
                      }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-900">{onboardingStats?.learning.appropriate || 0}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Prior Information Problems</span>
                <div className="flex items-center">
                  <div className="w-32 bg-gray-200 rounded-full h-2 mr-3">
                    <div
                      className="bg-red-500 h-2 rounded-full"
                      style={{
                        width: `${onboardingStats?.total > 0 ? (onboardingStats.learning.prior_info_problem / onboardingStats.total) * 100 : 0}%`,
                      }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-900">{onboardingStats?.learning.prior_info_problem || 0}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Department Distribution */}
      {studentStats?.departmentStats && studentStats.departmentStats.length > 0 && (
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">Department Distribution</h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {studentStats.departmentStats.map((dept: any) => (
                <div key={dept._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                  <span className="text-sm font-medium text-gray-700">{dept._id}</span>
                  <span className="text-sm font-semibold text-gray-900">{dept.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
