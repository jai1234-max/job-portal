import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { FileText, Calendar, User, MapPin, DollarSign } from 'lucide-react';
import * as applicationsApi from '../../api/applications';
import { Application } from '../../types';

const ApplicationsList: React.FC = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchApplications = async () => {
      setLoading(true);
      try {
        const response = await applicationsApi.getApplications();
        setApplications(response.data);
      } catch (err) {
        setError('Failed to load applications');
        setApplications([]);
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING': return 'text-yellow-600 bg-yellow-100';
      case 'REVIEWED': return 'text-blue-600 bg-blue-100';
      case 'INTERVIEWED': return 'text-purple-600 bg-purple-100';
      case 'ACCEPTED': return 'text-green-600 bg-green-100';
      case 'REJECTED': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const formatSalary = (salary: any) => {
    if (!salary) return 'Not specified';
    return `$${salary.min.toLocaleString()} - $${salary.max.toLocaleString()}`;
  };

  // Filter applications based on user role
  const filteredApplications = user?.role === 'CANDIDATE' 
    ? applications.filter(app => app.candidateId === user.id)
    : user?.role === 'EMPLOYER'
    ? applications.filter(app => app.job.employerId === user.id)
    : applications; // Admin sees all

  const title = user?.role === 'CANDIDATE' 
    ? 'My Applications' 
    : user?.role === 'EMPLOYER'
    ? 'Job Applications'
    : 'All Applications';

  const description = user?.role === 'CANDIDATE'
    ? 'Track the status of your job applications'
    : user?.role === 'EMPLOYER'
    ? 'Review and manage applications for your job postings'
    : 'Monitor all applications across the platform';

  if (loading) {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">Loading applications...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="text-center py-12">
          <p className="text-red-500 text-lg">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 text-blue-600 hover:text-blue-700 font-medium"
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
        <p className="text-gray-600 mt-1">{description}</p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">
              Recent Applications ({filteredApplications.length})
            </h2>
            {user?.role === 'EMPLOYER' && (
              <div className="flex space-x-2">
                <select className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500">
                  <option>All Statuses</option>
                  <option>Pending</option>
                  <option>Reviewed</option>
                  <option>Interviewed</option>
                  <option>Accepted</option>
                  <option>Rejected</option>
                </select>
              </div>
            )}
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {filteredApplications.length === 0 ? (
            <div className="p-12 text-center">
              <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No applications yet</h3>
              <p className="text-gray-600">
                {user?.role === 'CANDIDATE' 
                  ? "You haven't applied to any jobs yet. Start exploring opportunities!"
                  : "No applications received yet. Make sure your job postings are attractive to candidates."
                }
              </p>
            </div>
          ) : (
            filteredApplications.map((application) => (
              <div key={application.id} className="p-6 hover:bg-gray-50">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-3">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {application.job.title}
                      </h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(application.status)}`}>
                        {application.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="space-y-2">
                        <div className="flex items-center text-gray-600">
                          <User className="h-4 w-4 mr-2" />
                          <span className="text-sm">
                            {user?.role === 'CANDIDATE' 
                              ? application.job.employer.companyName
                              : `${application.candidate.firstName} ${application.candidate.lastName}`
                            }
                          </span>
                        </div>
                        <div className="flex items-center text-gray-600">
                          <MapPin className="h-4 w-4 mr-2" />
                          <span className="text-sm">{application.job.location}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center text-gray-600">
                          <Calendar className="h-4 w-4 mr-2" />
                          <span className="text-sm">
                            Applied {new Date(application.appliedAt).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="flex items-center text-gray-600">
                          <DollarSign className="h-4 w-4 mr-2" />
                          <span className="text-sm">{formatSalary(application.job.salary)}</span>
                        </div>
                      </div>
                    </div>

                    {application.coverLetter && (
                      <div className="mb-4">
                        <h4 className="text-sm font-medium text-gray-900 mb-2">Cover Letter</h4>
                        <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-md">
                          {application.coverLetter}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="ml-6 flex flex-col space-y-2">
                    {user?.role === 'EMPLOYER' && (
                      <>
                        <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
                          Review
                        </button>
                        <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200">
                          Contact
                        </button>
                      </>
                    )}
                    {user?.role === 'CANDIDATE' && (
                      <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200">
                        View Job
                      </button>
                    )}
                    {user?.role === 'ADMIN' && (
                      <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200">
                        View Details
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default ApplicationsList;