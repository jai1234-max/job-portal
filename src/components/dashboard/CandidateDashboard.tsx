import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { 
  Search, 
  FileText, 
  Eye, 
  CheckCircle, 
  Clock, 
  XCircle,
  TrendingUp
} from 'lucide-react';
import * as applicationsApi from '../../api/applications';
import { Application } from '../../types';

const CandidateDashboard: React.FC = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await applicationsApi.getApplications();
        const userApplications = response.data.filter(app => app.candidateId === user?.id);
        setApplications(userApplications);
      } catch (error) {
        console.error('Failed to fetch applications:', error);
        setApplications([]);
      } finally {
        setLoading(false);
      }
    };

    if (user?.id) {
      fetchApplications();
    }
  }, [user?.id]);

  const pendingApplications = applications.filter(app => app.status === 'PENDING').length;
  const reviewedApplications = applications.filter(app => app.status === 'REVIEWED').length;
  const interviewedApplications = applications.filter(app => app.status === 'INTERVIEWED').length;
  const acceptedApplications = applications.filter(app => app.status === 'ACCEPTED').length;
  const rejectedApplications = applications.filter(app => app.status === 'REJECTED').length;

  const stats = [
    {
      title: 'Jobs Applied',
      value: applications.length.toString(),
      icon: FileText,
      color: 'bg-blue-500',
      change: `+${applications.filter(app => 
        new Date(app.appliedAt) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
      ).length} this week`
    },
    {
      title: 'Profile Views',
      value: '47', // This would come from a separate API
      icon: Eye,
      color: 'bg-green-500',
      change: '+8 this week'
    },
    {
      title: 'Applications Pending',
      value: pendingApplications.toString(),
      icon: Clock,
      color: 'bg-yellow-500',
      change: `${pendingApplications > 0 ? '+' : ''}${pendingApplications} from last week`
    },
    {
      title: 'Interviews Scheduled',
      value: interviewedApplications.toString(),
      icon: CheckCircle,
      color: 'bg-purple-500',
      change: `+${interviewedApplications} this week`
    }
  ];

  const recentApplications = applications
    .sort((a, b) => new Date(b.appliedAt).getTime() - new Date(a.appliedAt).getTime())
    .slice(0, 3)
    .map(app => ({
      id: app.id,
      jobTitle: app.job.title,
      company: app.job.employer.companyName,
      appliedDate: app.appliedAt,
      status: app.status.toLowerCase()
    }));

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'reviewed': return 'text-blue-600 bg-blue-100';
      case 'interviewed': return 'text-purple-600 bg-purple-100';
      case 'accepted': return 'text-green-600 bg-green-100';
      case 'rejected': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {user?.firstName}!
        </h1>
        <p className="text-gray-600 mt-1">
          Here's what's happening with your job search today.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.title} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
              <div className="mt-4">
                <p className="text-sm text-gray-500">{stat.change}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Applications */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Recent Applications</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentApplications.length === 0 ? (
                <div className="text-center py-8">
                  <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">No applications yet</p>
                  <p className="text-sm text-gray-400 mt-1">Start applying to jobs to see them here</p>
                </div>
              ) : (
                recentApplications.map((application) => (
                  <div key={application.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div>
                      <h3 className="font-medium text-gray-900">{application.jobTitle}</h3>
                      <p className="text-sm text-gray-600">{application.company}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        Applied on {new Date(application.appliedDate).toLocaleDateString()}
                      </p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(application.status)}`}>
                      {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                    </span>
                  </div>
                ))
              )}
            </div>
            <div className="mt-4">
              <button className="w-full text-center py-2 text-blue-600 hover:text-blue-700 font-medium">
                View All Applications
              </button>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Quick Actions</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              <button className="w-full flex items-center justify-center px-4 py-3 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700">
                <Search className="h-4 w-4 mr-2" />
                Find New Jobs
              </button>
              <button className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                <FileText className="h-4 w-4 mr-2" />
                Update Resume
              </button>
              <button className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                <TrendingUp className="h-4 w-4 mr-2" />
                View Profile Analytics
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandidateDashboard;