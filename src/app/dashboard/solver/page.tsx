'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function SolverDashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('profile');
  const [user, setUser] = useState({ firstName: '', lastName: '' });

  const tabs = [
    { id: 'profile', name: 'Profile', icon: '👤' },
    { id: 'assessments', name: 'Assessments', icon: '📊' },
    { id: 'sessions', name: 'Sessions', icon: '📚' },
    { id: 'activities', name: 'Activities', icon: '🎯' },
    { id: 'rubrics', name: 'Rubrics', icon: '📋' },
    { id: 'analysis', name: 'Uwazi Analysis', icon: '🔍' }
  ];

  useEffect(() => {
    const userData = localStorage.getItem('userData');
    if (userData) {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('userData');
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <div className="w-64 bg-white shadow-lg">
        <div className="p-6 border-b">
          <h1 className="text-2xl font-bold text-gray-900">Uwazi</h1>
          <span className="mt-2 px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full">Solver</span>
        </div>
        
        <nav className="mt-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center px-6 py-3 text-left transition-colors ${
                activeTab === tab.id
                  ? 'bg-orange-50 text-orange-600 border-r-2 border-orange-500'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <span className="mr-3 text-lg">{tab.icon}</span>
              {tab.name}
            </button>
          ))}
        </nav>
      </div>

      <div className="flex-1">
        <header className="bg-white shadow-sm border-b">
          <div className="px-6 py-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-900">
                {tabs.find(tab => tab.id === activeTab)?.name}
              </h2>
              <div className="flex items-center space-x-4">
                <span className="text-gray-700">
                  Welcome, {user.firstName && user.lastName ? `${user.firstName} ${user.lastName}` : 'User'}
                </span>
                <button 
                  onClick={handleLogout}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-md text-sm transition-colors"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </header>

        <div className="p-6">
          <div className="bg-white rounded-lg shadow">
            {activeTab === 'profile' && <ProfileSection user={user} />}
            {activeTab === 'assessments' && <AssessmentsSection />}
            {activeTab === 'sessions' && <SessionsSection />}
            {activeTab === 'activities' && <ActivitiesSection />}
            {activeTab === 'rubrics' && <RubricsSection />}
            {activeTab === 'analysis' && <AnalysisSection />}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProfileSection({ user }: { user: any }) {
  return (
    <div className="p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Full Name</label>
            <p className="mt-1 text-sm text-gray-900">
              {user.firstName && user.lastName ? `${user.firstName} ${user.lastName}` : 'Not provided'}
            </p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <p className="mt-1 text-sm text-gray-900">{user.email || 'Not provided'}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Role</label>
            <p className="mt-1 text-sm text-gray-900">{user.role || 'Solver'}</p>
          </div>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Date of Birth</label>
            <p className="mt-1 text-sm text-gray-900">{user.dateOfBirth || 'Not provided'}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Phone</label>
            <p className="mt-1 text-sm text-gray-900">{user.phoneNumber || 'Not provided'}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Gender</label>
            <p className="mt-1 text-sm text-gray-900">{user.gender || 'Not provided'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function AssessmentsSection() {
  const assessments = [
    { id: 1, name: 'Math Assessment', score: 85, date: '2024-03-15', status: 'Completed' },
    { id: 2, name: 'Science Quiz', score: 92, date: '2024-03-10', status: 'Completed' },
    { id: 3, name: 'Reading Comprehension', score: 78, date: '2024-03-05', status: 'Completed' }
  ];

  return (
    <div className="p-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-green-50 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-green-800">Average Score</h3>
          <p className="text-3xl font-bold text-green-600">85%</p>
        </div>
        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-blue-800">Total Assessments</h3>
          <p className="text-3xl font-bold text-blue-600">12</p>
        </div>
        <div className="bg-orange-50 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-orange-800">This Month</h3>
          <p className="text-3xl font-bold text-orange-600">3</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Assessment</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Score</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {assessments.map((assessment) => (
              <tr key={assessment.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {assessment.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    assessment.score >= 90 ? 'bg-green-100 text-green-800' :
                    assessment.score >= 80 ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {assessment.score}%
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{assessment.date}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{assessment.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SessionsSection() {
  const sessions = [
    { id: 1, topic: 'Algebra Basics', duration: '45 min', date: '2024-03-15', progress: 100 },
    { id: 2, topic: 'Geometry Fundamentals', duration: '60 min', date: '2024-03-12', progress: 75 },
    { id: 3, topic: 'Statistics Introduction', duration: '30 min', date: '2024-03-10', progress: 50 }
  ];

  return (
    <div className="p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sessions.map((session) => (
          <div key={session.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
            <h3 className="font-semibold text-gray-900 mb-2">{session.topic}</h3>
            <p className="text-sm text-gray-600 mb-2">Duration: {session.duration}</p>
            <p className="text-sm text-gray-600 mb-3">Date: {session.date}</p>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-green-500 h-2 rounded-full" 
                style={{ width: `${session.progress}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-600 mt-2">{session.progress}% Complete</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ActivitiesSection() {
  const activities = [
    { id: 1, title: 'Math Problem Set #5', type: 'Assignment', dueDate: '2024-03-20', status: 'Pending' },
    { id: 2, title: 'Science Lab Report', type: 'Assignment', dueDate: '2024-03-18', status: 'In Progress' },
    { id: 3, title: 'Reading Quiz', type: 'Generated', dueDate: '2024-03-22', status: 'Not Started' },
    { id: 4, title: 'History Essay', type: 'Assignment', dueDate: '2024-03-25', status: 'Completed' },
    { id: 5, title: 'Chemistry Experiment', type: 'Lab', dueDate: '2024-03-28', status: 'Upcoming' }
  ];

  return (
    <div className="p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {activities.map((activity) => (
          <div key={activity.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
            <h3 className="font-semibold text-gray-900 mb-2">{activity.title}</h3>
            <p className="text-sm text-gray-600 mb-2">Type: {activity.type}</p>
            <p className="text-sm text-gray-600 mb-3">Due: {activity.dueDate}</p>
            <span className={`px-2 py-1 rounded-full text-xs ${
              activity.status === 'Completed' ? 'bg-green-100 text-green-800' :
              activity.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' :
              activity.status === 'Pending' ? 'bg-orange-100 text-orange-800' :
              'bg-gray-100 text-gray-800'
            }`}>
              {activity.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function RubricsSection() {
  const rubrics = [
    { id: 1, name: 'Math Assessment Rubric', subject: 'Mathematics', criteria: 5, lastUsed: '2024-03-15' },
    { id: 2, name: 'Science Lab Rubric', subject: 'Science', criteria: 4, lastUsed: '2024-03-12' },
    { id: 3, name: 'Writing Assessment', subject: 'English', criteria: 6, lastUsed: '2024-03-10' }
  ];

  return (
    <div className="p-6">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rubric Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subject</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Criteria</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Last Used</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {rubrics.map((rubric) => (
              <tr key={rubric.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {rubric.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{rubric.subject}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{rubric.criteria}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{rubric.lastUsed}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <button className="text-orange-600 hover:text-orange-900">View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AnalysisSection() {
  return (
    <div className="p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-blue-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-blue-800 mb-2">Performance Trends</h3>
          <p className="text-3xl font-bold text-blue-600 mb-2">↗ 15%</p>
          <p className="text-sm text-blue-700">Improvement over last month</p>
        </div>
        <div className="bg-green-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-green-800 mb-2">Strengths Identified</h3>
          <p className="text-3xl font-bold text-green-600 mb-2">7</p>
          <p className="text-sm text-green-700">Key areas of excellence</p>
        </div>
      </div>
      
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Analysis Reports</h3>
          <div className="space-y-3">
            <div className="border-l-4 border-blue-500 pl-4 py-2">
              <h4 className="font-medium text-gray-900">Math Performance Analysis</h4>
              <p className="text-sm text-gray-600">Generated on March 15, 2024</p>
            </div>
            <div className="border-l-4 border-green-500 pl-4 py-2">
              <h4 className="font-medium text-gray-900">Learning Pattern Recognition</h4>
              <p className="text-sm text-gray-600">Generated on March 12, 2024</p>
            </div>
            <div className="border-l-4 border-orange-500 pl-4 py-2">
              <h4 className="font-medium text-gray-900">Skill Gap Assessment</h4>
              <p className="text-sm text-gray-600">Generated on March 10, 2024</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}