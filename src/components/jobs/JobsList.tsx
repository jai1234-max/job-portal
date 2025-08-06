import React, { useState, useMemo, useEffect } from 'react';
import { JobFilters as JobFiltersType, Job } from '../../types';
import JobFilters from './JobFilters';
import JobCard from './JobCard';
import JobPostForm from './JobPostForm';
import { useAuth } from '../../contexts/AuthContext';
import * as jobsApi from '../../api/jobs';

const JobsList: React.FC = () => {
  const { user } = useAuth();
  const [filters, setFilters] = useState<JobFiltersType>({});
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [showJobForm, setShowJobForm] = useState(false);

  useEffect(() => {
    fetchJobs();
  }, []);

  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      if (filters.search && !job.title.toLowerCase().includes(filters.search.toLowerCase()) &&
          !job.description.toLowerCase().includes(filters.search.toLowerCase())) {
        return false;
      }
      if (filters.location && job.location !== filters.location) {
        return false;
      }
      if (filters.type && job.type !== filters.type) {
        return false;
      }
      if (filters.experienceLevel && job.experienceLevel !== filters.experienceLevel) {
        return false;
      }
      if (filters.salaryMin && job.salary && job.salary.min < filters.salaryMin) {
        return false;
      }
      return true;
    });
  }, [filters, jobs]);

  const handleApply = async (jobId: string) => {
    try {
      await applicationsApi.applyToJob({
        jobId: jobId,
        coverLetter: 'I am interested in this position and would like to apply.'
      });
      alert('Application submitted successfully!');
    } catch (error) {
      alert('Failed to submit application. Please try again.');
    }
  };

  const handleView = (jobId: string) => {
    // In a real app, this would navigate to the job details page
    alert(`Viewing job ${jobId} details! (This is a demo)`);
  };

  const handleJobCreated = () => {
    // Refresh the jobs list after creating a new job
    fetchJobs();
  };

  const fetchJobs = async () => {
    setLoading(true);
    try {
      let response;
      if (user?.role === 'EMPLOYER') {
        // Employers see their own jobs
        response = await jobsApi.getMyJobs();
      } else {
        // Others see all jobs
        response = await jobsApi.getJobs();
      }
      setJobs(response.data);
    } catch (error) {
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  const isCandidate = user?.role === 'CANDIDATE';

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          {user?.role === 'EMPLOYER' ? 'My Jobs' : user?.role === 'ADMIN' ? 'All Jobs' : 'Find Jobs'}
        </h1>
        <p className="text-gray-600 mt-1">
          {user?.role === 'EMPLOYER' 
            ? 'Manage your job postings and applications'
            : user?.role === 'ADMIN'
            ? 'Monitor all job postings on the platform'
            : 'Discover opportunities that match your skills and interests'
          }
        </p>
      </div>

      <JobFilters filters={filters} onFiltersChange={setFilters} />

      <div className="mb-4 flex items-center justify-between">
        <p className="text-gray-600">
          Showing {filteredJobs.length} of {jobs.length} jobs
        </p>
        {user?.role === 'EMPLOYER' && (
          <button 
            onClick={() => setShowJobForm(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Post New Job
          </button>
        )}
      </div>

      <div className="space-y-6">
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Loading jobs...</p>
          </div>
        ) : filteredJobs.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No jobs found matching your criteria.</p>
            <button 
              onClick={() => setFilters({})}
              className="mt-4 px-4 py-2 text-blue-600 hover:text-blue-700 font-medium"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          filteredJobs.map(job => (
            <JobCard
              key={job.id}
              job={job}
              onApply={isCandidate ? handleApply : undefined}
              onView={handleView}
              showEmployerActions={user?.role === 'EMPLOYER' || user?.role === 'ADMIN'}
            />
          ))
        )}
      </div>

      {/* Job Post Form Modal */}
      {showJobForm && (
        <JobPostForm
          onClose={() => setShowJobForm(false)}
          onSuccess={handleJobCreated}
        />
      )}
    </div>
  );
};

export default JobsList;