import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { 
  Home, 
  Briefcase, 
  Users, 
  FileText, 
  Settings, 
  BarChart3,
  Building2,
  Search,
  PlusCircle
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  currentView: string;
  onViewChange: (view: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, currentView, onViewChange }) => {
  const { user } = useAuth();

  const getMenuItems = () => {
    const baseItems = [
      { id: 'dashboard', label: 'Dashboard', icon: Home }
    ];

    switch (user?.role) {
      case 'CANDIDATE':
        return [
          ...baseItems,
          { id: 'jobs', label: 'Find Jobs', icon: Search },
          { id: 'applications', label: 'My Applications', icon: FileText },
          { id: 'profile', label: 'Profile', icon: Settings }
        ];
      
      case 'EMPLOYER':
        return [
          ...baseItems,
          { id: 'jobs', label: 'My Jobs', icon: Briefcase },
          { id: 'post-job', label: 'Post Job', icon: PlusCircle },
          { id: 'applications', label: 'Applications', icon: FileText },
          { id: 'company', label: 'Company Profile', icon: Building2 }
        ];
      
      case 'ADMIN':
        return [
          ...baseItems,
          { id: 'users', label: 'Users', icon: Users },
          { id: 'jobs', label: 'All Jobs', icon: Briefcase },
          { id: 'analytics', label: 'Analytics', icon: BarChart3 },
          { id: 'settings', label: 'Settings', icon: Settings }
        ];
      
      default:
        return baseItems;
    }
  };

  const menuItems = getMenuItems();

  return (
    <div className={`${
      isOpen ? 'translate-x-0' : '-translate-x-full'
    } fixed inset-y-0 left-0 z-50 w-64 bg-gray-900 transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}>
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-center h-16 px-4 bg-gray-800">
          <div className="flex items-center">
            <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">JP</span>
            </div>
            <span className="ml-3 text-white font-bold text-lg">JobPortal</span>
          </div>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  currentView === item.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }`}
              >
                <Icon className="h-5 w-5 mr-3" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;