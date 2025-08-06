import React from 'react';
import { Job } from '../../types';
import { MapPin, Clock, DollarSign, Building2, Users } from 'lucide-react';

interface JobCardProps {
  job: Job;
  onApply?: (jobId: string) => void;
  onView?: (jobId: string) => void;
  showEmployerActions?: boolean;
}

const JobCard: React.FC<JobCardProps> = ({ 
  job, 
  onApply, 
  onView, 
  showEmployerActions = false 
}) => {
  const formatSalary = (salary: Job['salary']) => {
    if (!salary) return 'Salary not specified';
    return `$${salary.min.toLocaleString()} - $${salary.max.toLocaleString()}`;
  };

  const getExperienceBadgeColor = (level: string) => {
    switch (level) {
      case 'ENTRY': return 'bg-green-100 text-green-800';
      case 'MID': return 'bg-blue-100 text-blue-800';
      case 'SENIOR': return 'bg-purple-100 text-purple-800';
      case 'LEAD': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case 'FULL_TIME': return 'bg-green-100 text-green-800';
      case 'PART_TIME': return 'bg-yellow-100 text-yellow-800';
      case 'CONTRACT': return 'bg-blue-100 text-blue-800';
      case 'INTERNSHIP': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-4 flex-1">
          {job.employer.companyLogo && (
            <img
              src={job.employer.companyLogo}
              alt={job.employer.companyName}
              className="w-12 h-12 rounded-lg object-cover"
            />
          )}
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  {job.title}
                </h3>
                <div className="flex items-center text-gray-600 mb-2">
                  <Building2 className="h-4 w-4 mr-1" />
                  <span className="text-sm">{job.employer.companyName}</span>
                </div>
              </div>
              
              {showEmployerActions && (
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <Users className="h-4 w-4" />
                  <span>{job.applicationsCount} applications</span>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTypeBadgeColor(job.type)}`}>
                {job.type.replace('_', ' ')}
              </span>
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getExperienceBadgeColor(job.experienceLevel)}`}>
                {job.experienceLevel}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-1" />
                <span>{job.location}</span>
              </div>
              <div className="flex items-center">
                <DollarSign className="h-4 w-4 mr-1" />
                <span>{formatSalary(job.salary)}</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-1" />
                <span>{new Date(job.postedAt).toLocaleDateString()}</span>
              </div>
            </div>

            <p className="text-gray-700 text-sm mb-4 line-clamp-2">
              {job.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-4">
              {job.requirements.slice(0, 3).map((req, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                >
                  {req}
                </span>
              ))}
              {job.requirements.length > 3 && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium text-gray-600">
                  +{job.requirements.length - 3} more
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
        <div className="text-sm text-gray-500">
          {job.deadline && (
            <span>
              Deadline: {new Date(job.deadline).toLocaleDateString()}
            </span>
          )}
        </div>
        
        <div className="flex space-x-2">
          {onView && (
            <button
              onClick={() => onView(job.id)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
            >
              View Details
            </button>
          )}
          {onApply && (
            <button
              onClick={() => onApply(job.id)}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors"
            >
              Apply Now
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobCard;