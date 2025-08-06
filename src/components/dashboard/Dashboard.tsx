import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import CandidateDashboard from './CandidateDashboard';
import EmployerDashboard from './EmployerDashboard';
import AdminDashboard from './AdminDashboard';

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  switch (user?.role) {
    case 'CANDIDATE':
      return <CandidateDashboard />;
    case 'EMPLOYER':
      return <EmployerDashboard />;
    case 'ADMIN':
      return <AdminDashboard />;
    default:
      return (
        <div className="p-6">
          <h1 className="text-2xl font-bold text-gray-900">Welcome to JobPortal</h1>
          <p className="text-gray-600 mt-2">Please select a role to continue.</p>
        </div>
      );
  }
};

export default Dashboard;