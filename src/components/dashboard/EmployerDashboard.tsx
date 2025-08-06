import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { 
  Briefcase, 
  Users, 
  Eye, 
  Plus,
  TrendingUp,
  FileText
} from 'lucide-react';

const EmployerDashboard: React.FC = () => {
  const { user } = useAuth();

  const stats = [
    {
      title: 'Active Jobs',
      value: '8',
      icon: Briefcase,
      color: 'bg-blue-500',
      change: '+2 this month'
    },
    {
      title: 'Total Applications',
      value: '156',
      icon: Users,
      color: 'bg-green-500',
      change: '+23 this week'
    },
    {
      title: 'Views This Week',
      value: '1,247',
      icon: Eye,
      color: 'bg-purple-500',
      change: '+15% from last week'
    },
    {
      title: 'Interviews Scheduled',
      value: '12',
      icon: FileText,
      color: 'bg-orange-500',
      change: '+4 this week'
    }
  ];

  const recentJobs = [
    {
      id: '1',
      title: 'Senior Full Stack Developer',
      posted: '2024-01-20',
      applications: 23,
      status: 'active'
    },
    {
      id: '2',
      title: 'Product Manager',
      posted: '2024-01-18',
      applications: 45,
      status: 'active'
    },
    {
      id: '3',
      title: 'UX/UI Designer',
      posted: '2024-01-15',
      applications: 67,
      status: 'active'
    }
  ];

  const recentApplications = [
    {
      id: '1',
      candidateName: 'John Smith',
      jobTitle: 'Senior Full Stack Developer',
      appliedDate: '2024-01-21',
      status: 'pending'
    },
    {
      id: '2',
      candidateName: 'Sarah Johnson',
      jobTitle: 'Product Manager',
      appliedDate: '2024-01-21',
      status: 'reviewed'
    },
    {
      id: '3',
      candidateName: 'Mike Davis',
      jobTitle: 'UX/UI Designer',
      appliedDate: '2024-01-20',
      status: 'interviewed'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'reviewed': return 'text-blue-600 bg-blue-100';
      case 'interviewed': return 'text-purple-600 bg-purple-100';
      case 'accepted': return 'text-green-600 bg-green-100';
      case 'rejected': return 'text-red-600 bg-red-100';
      case 'active': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {user?.firstName}!
        </h1>
        <p className="text-gray-600 mt-1">
          Here's an overview of your hiring activity.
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
        {/* Recent Jobs */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Recent Jobs</h2>
            <button className="flex items-center text-blue-600 hover:text-blue-700 font-medium">
              <Plus className="h-4 w-4 mr-1" />
              Post New Job
            </button>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentJobs.map((job) => (
                <div key={job.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div>
                    <h3 className="font-medium text-gray-900">{job.title}</h3>
                    <p className="text-sm text-gray-600">
                      {job.applications} applications
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Posted on {new Date(job.posted).toLocaleDateString()}
                    </p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(job.status)}`}>
                    {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <button className="w-full text-center py-2 text-blue-600 hover:text-blue-700 font-medium">
                View All Jobs
              </button>
            </div>
          </div>
        </div>

        {/* Recent Applications */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Recent Applications</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentApplications.map((application) => (
                <div key={application.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div>
                    <h3 className="font-medium text-gray-900">{application.candidateName}</h3>
                    <p className="text-sm text-gray-600">{application.jobTitle}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      Applied on {new Date(application.appliedDate).toLocaleDateString()}
                    </p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(application.status)}`}>
                    {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <button className="w-full text-center py-2 text-blue-600 hover:text-blue-700 font-medium">
                View All Applications
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployerDashboard;