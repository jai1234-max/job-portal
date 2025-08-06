import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { 
  Users, 
  Briefcase, 
  Building2, 
  TrendingUp,
  UserCheck,
  AlertCircle,
  Activity,
  Globe
} from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const { user } = useAuth();

  const stats = [
    {
      title: 'Total Users',
      value: '2,847',
      icon: Users,
      color: 'bg-blue-500',
      change: '+145 this month'
    },
    {
      title: 'Active Jobs',
      value: '428',
      icon: Briefcase,
      color: 'bg-green-500',
      change: '+32 this week'
    },
    {
      title: 'Companies',
      value: '186',
      icon: Building2,
      color: 'bg-purple-500',
      change: '+8 this month'
    },
    {
      title: 'Success Rate',
      value: '73%',
      icon: TrendingUp,
      color: 'bg-orange-500',
      change: '+5% from last month'
    }
  ];

  const recentActivity = [
    {
      id: '1',
      type: 'user_registered',
      message: 'New candidate John Smith registered',
      timestamp: '2024-01-21T10:30:00Z'
    },
    {
      id: '2',
      type: 'job_posted',
      message: 'TechCorp Inc. posted Senior Developer position',
      timestamp: '2024-01-21T09:15:00Z'
    },
    {
      id: '3',
      type: 'application',
      message: '23 new applications received',
      timestamp: '2024-01-21T08:45:00Z'
    },
    {
      id: '4',
      type: 'company_verified',
      message: 'InnovateLabs company profile verified',
      timestamp: '2024-01-20T16:20:00Z'
    }
  ];

  const systemAlerts = [
    {
      id: '1',
      type: 'warning',
      message: 'Server response time increased by 15%',
      timestamp: '2024-01-21T11:00:00Z'
    },
    {
      id: '2',
      type: 'info',
      message: 'Database backup completed successfully',
      timestamp: '2024-01-21T02:00:00Z'
    }
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'user_registered': return UserCheck;
      case 'job_posted': return Briefcase;
      case 'application': return Activity;
      case 'company_verified': return Building2;
      default: return Activity;
    }
  };

  const getAlertColor = (type: string) => {
    switch (type) {
      case 'warning': return 'text-yellow-600 bg-yellow-100';
      case 'error': return 'text-red-600 bg-red-100';
      case 'info': return 'text-blue-600 bg-blue-100';
      case 'success': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">
          Admin Dashboard
        </h1>
        <p className="text-gray-600 mt-1">
          Monitor and manage the JobPortal platform.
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
        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentActivity.map((activity) => {
                const Icon = getActivityIcon(activity.type);
                return (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                        <Icon className="h-4 w-4 text-gray-600" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900">{activity.message}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date(activity.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-4">
              <button className="w-full text-center py-2 text-blue-600 hover:text-blue-700 font-medium">
                View All Activity
              </button>
            </div>
          </div>
        </div>

        {/* System Alerts */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">System Alerts</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {systemAlerts.map((alert) => (
                <div key={alert.id} className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    <AlertCircle className="h-5 w-5 text-yellow-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900">{alert.message}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(alert.timestamp).toLocaleString()}
                    </p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getAlertColor(alert.type)}`}>
                    {alert.type}
                  </span>
                </div>
              ))}
            </div>
            
            {/* Quick Actions */}
            <div className="mt-6 pt-4 border-t border-gray-200">
              <h3 className="text-sm font-medium text-gray-900 mb-3">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-2">
                <button className="flex items-center justify-center px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                  <Users className="h-4 w-4 mr-1" />
                  Manage Users
                </button>
                <button className="flex items-center justify-center px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                  <Globe className="h-4 w-4 mr-1" />
                  System Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;