import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  BarChart3, 
  Trash2, 
  Shield, 
  TrendingUp,
  Star,
  DollarSign,
  Calendar,
  MessageCircle
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import DashboardNavbar from '../../components/DashboardNavbar';

const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const { sessions, consultancies, communities, getInstructors, getCustomers } = useData();
  const [activeTab, setActiveTab] = useState('analytics');

  const getAllUsers = () => {
    return JSON.parse(localStorage.getItem('eternalUsers') || '[]');
  };

  const removeUser = (userId: string) => {
    if (!confirm('Are you sure you want to remove this user? This action cannot be undone.')) {
      return;
    }
    
    const users = getAllUsers();
    const updatedUsers = users.filter((u: any) => u.id !== userId);
    localStorage.setItem('eternalUsers', JSON.stringify(updatedUsers));
    
    // Update related data
    const savedSessions = JSON.parse(localStorage.getItem('eternalSessions') || '[]');
    const updatedSessions = savedSessions.filter((s: any) => s.instructorId !== userId && !s.currentParticipants.includes(userId));
    localStorage.setItem('eternalSessions', JSON.stringify(updatedSessions));
    
    const savedConsultancies = JSON.parse(localStorage.getItem('eternalConsultancies') || '[]');
    const updatedConsultancies = savedConsultancies.filter((c: any) => c.instructorId !== userId && c.customerId !== userId);
    localStorage.setItem('eternalConsultancies', JSON.stringify(updatedConsultancies));
    
    const savedCommunities = JSON.parse(localStorage.getItem('eternalCommunities') || '[]');
    const updatedCommunities = savedCommunities.map((c: any) => ({
      ...c,
      members: c.members.filter(id => id !== userId)
    }));
    localStorage.setItem('eternalCommunities', JSON.stringify(updatedCommunities));
    
    const savedMeetings = JSON.parse(localStorage.getItem('eternalMeetings') || '[]');
    const updatedMeetings = savedMeetings.filter((m: any) => m.instructorId !== userId && !m.participants.includes(userId));
    localStorage.setItem('eternalMeetings', JSON.stringify(updatedMeetings));
    
    alert('User removed successfully');
    window.location.reload(); // Refresh to update analytics
  };

  const getSubscriptionStats = () => {
    const customers = getCustomers();
    const stats = { Silver: 0, Gold: 0, Platinum: 0 };
    customers.forEach((customer: any) => {
      if (customer.subscription) {
        stats[customer.subscription as keyof typeof stats]++;
      }
    });
    return stats;
  };

  const getSessionPerformance = () => {
    const allSessions = JSON.parse(localStorage.getItem('eternalSessions') || '[]');
    const performance = allSessions.map((session: any) => ({
      ...session,
      bookingRate: (session.currentParticipants.length / session.maxParticipants) * 100,
      revenue: session.currentParticipants.length * session.price
    }));
    return performance.sort((a, b) => b.revenue - a.revenue);
  };

  const getCommunityEngagement = () => {
    const allCommunities = JSON.parse(localStorage.getItem('eternalCommunities') || '[]');
    return allCommunities.map((community: any) => ({
      ...community,
      engagement: community.messages.length / community.members.length || 0
    })).sort((a, b) => b.engagement - a.engagement);
  };

  const getTopInstructors = () => {
    const instructors = getInstructors();
    const allSessions = JSON.parse(localStorage.getItem('eternalSessions') || '[]');
    return instructors.map((instructor: any) => {
      const instructorSessions = allSessions.filter((s: any) => s.instructorId === instructor.id);
      const totalRevenue = instructorSessions.reduce((sum, session) => 
        sum + (session.currentParticipants.length * session.price), 0
      );
      const totalParticipants = instructorSessions.reduce((sum, session) => 
        sum + session.currentParticipants.length, 0
      );
      
      return {
        ...instructor,
        totalSessions: instructorSessions.length,
        totalRevenue,
        totalParticipants,
        avgRating: 4.8 // Mock rating
      };
    }).sort((a, b) => b.totalRevenue - a.totalRevenue);
  };

  const tabs = [
    { id: 'analytics', name: 'Analytics', icon: BarChart3 },
    { id: 'users', name: 'User Management', icon: Users },
    { id: 'performance', name: 'Performance', icon: TrendingUp },
    { id: 'reports', name: 'Reports', icon: MessageCircle }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <DashboardNavbar />
      <div className="pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Welcome, {user?.name}! Here's your platform overview.</p>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="bg-white rounded-xl shadow-lg p-6">
              <nav className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                      activeTab === tab.id
                        ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <tab.icon className="w-5 h-5" />
                    <span>{tab.name}</span>
                  </button>
                ))}
              </nav>
            </div>
          </motion.div>

          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-3"
          >
            <div className="bg-white rounded-xl shadow-lg p-8">
              {/* Analytics Tab */}
              {activeTab === 'analytics' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Platform Analytics</h2>
                  
                  {/* Overview Cards */}
                  <div className="grid md:grid-cols-4 gap-6 mb-8">
                    <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg p-6 text-white">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-purple-100">Total Users</p>
                          <p className="text-2xl font-bold">{getAllUsers().length}</p>
                          <p className="text-xs text-purple-200">
                            {getCustomers().length} Customers, {getInstructors().length} Instructors
                          </p>
                        </div>
                        <Users className="w-8 h-8 text-purple-200" />
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-6 text-white">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-blue-100">Total Sessions</p>
                          <p className="text-2xl font-bold">{JSON.parse(localStorage.getItem('eternalSessions') || '[]').length}</p>
                          <p className="text-xs text-blue-200">
                            {JSON.parse(localStorage.getItem('eternalSessions') || '[]').filter((s: any) => s.type === 'online').length} Online, {JSON.parse(localStorage.getItem('eternalSessions') || '[]').filter((s: any) => s.type === 'offline').length} Offline
                          </p>
                        </div>
                        <Calendar className="w-8 h-8 text-blue-200" />
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-6 text-white">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-green-100">Active Communities</p>
                          <p className="text-2xl font-bold">{JSON.parse(localStorage.getItem('eternalCommunities') || '[]').length}</p>
                          <p className="text-xs text-green-200">
                            {JSON.parse(localStorage.getItem('eternalCommunities') || '[]').reduce((sum: number, c: any) => sum + c.members.length, 0)} Total Members
                          </p>
                        </div>
                        <MessageCircle className="w-8 h-8 text-green-200" />
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg p-6 text-white">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-orange-100">Revenue</p>
                          <p className="text-2xl font-bold">
                            ${JSON.parse(localStorage.getItem('eternalSessions') || '[]').reduce((sum: number, s: any) => sum + (s.currentParticipants.length * s.price), 0)}
                          </p>
                          <p className="text-xs text-orange-200">From Sessions</p>
                        </div>
                        <DollarSign className="w-8 h-8 text-orange-200" />
                      </div>
                    </div>
                  </div>

                  {/* Subscription Distribution */}
                  <div className="mb-8">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Subscription Distribution</h3>
                    <div className="grid md:grid-cols-3 gap-4">
                      {Object.entries(getSubscriptionStats()).map(([tier, count]) => (
                        <div key={tier} className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-center justify-between">
                            <span className="font-medium text-gray-900">{tier}</span>
                            <span className="text-2xl font-bold text-purple-600">{count}</span>
                          </div>
                          <div className="mt-2 text-sm text-gray-600">
                            subscribers
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Community Engagement */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Community Engagement</h3>
                    <div className="space-y-3">
                      {getCommunityEngagement().map((community) => (
                        <div key={community.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                          <div>
                            <h4 className="font-medium text-gray-900">{community.name}</h4>
                            <p className="text-sm text-gray-600">{community.members.length} members</p>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-semibold text-purple-600">
                              {community.engagement.toFixed(1)}
                            </p>
                            <p className="text-sm text-gray-500">messages/member</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* User Management Tab */}
              {activeTab === 'users' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">User Management</h2>
                  
                  <div className="space-y-6">
                    {/* Customers */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                        <Users className="w-5 h-5" />
                        <span>Customers ({getCustomers().length})</span>
                      </h3>
                      <div className="overflow-x-auto">
                        <table className="min-w-full bg-white border border-gray-200 rounded-lg">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Age</th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subscription</th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Joined</th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-200">
                            {getCustomers().map((customer: any) => (
                              <tr key={customer.id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                  {customer.name}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                  {customer.email}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                  {customer.age}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                  <span className={`px-2 py-1 rounded-full text-xs ${
                                    customer.subscription === 'Platinum' ? 'bg-purple-100 text-purple-800' :
                                    customer.subscription === 'Gold' ? 'bg-yellow-100 text-yellow-800' :
                                    'bg-gray-100 text-gray-800'
                                  }`}>
                                    {customer.subscription || 'Silver'}
                                  </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                  {new Date(customer.joinedAt).toLocaleDateString()}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                  <button
                                    onClick={() => removeUser(customer.id)}
                                    className="text-red-600 hover:text-red-800 transition-colors"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* Instructors */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                        <Shield className="w-5 h-5" />
                        <span>Instructors ({getInstructors().length})</span>
                      </h3>
                      <div className="overflow-x-auto">
                        <table className="min-w-full bg-white border border-gray-200 rounded-lg">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Age</th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Sessions</th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rating</th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-200">
                            {getInstructors().map((instructor: any) => (
                              <tr key={instructor.id}>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                  {instructor.name}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                  {instructor.email}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                  {instructor.age}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                  {JSON.parse(localStorage.getItem('eternalSessions') || '[]').filter((s: any) => s.instructorId === instructor.id).length}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                  <div className="flex items-center space-x-1">
                                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                                    <span>4.8</span>
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                  <button
                                    onClick={() => removeUser(instructor.id)}
                                    className="text-red-600 hover:text-red-800 transition-colors"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Performance Tab */}
              {activeTab === 'performance' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Performance Analytics</h2>
                  
                  <div className="space-y-8">
                    {/* Top Instructors */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Performing Instructors</h3>
                      <div className="space-y-3">
                        {getTopInstructors().slice(0, 5).map((instructor: any, index) => (
                          <div key={instructor.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                            <div className="flex items-center space-x-4">
                              <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                                {index + 1}
                              </div>
                              <div>
                                <h4 className="font-medium text-gray-900">{instructor.name}</h4>
                                <p className="text-sm text-gray-600">{instructor.totalSessions} sessions</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold text-green-600">${instructor.totalRevenue}</p>
                              <p className="text-sm text-gray-500">{instructor.totalParticipants} participants</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Session Performance */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Session Performance</h3>
                      <div className="space-y-3">
                        {getSessionPerformance().slice(0, 5).map((session) => (
                          <div key={session.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                            <div>
                              <h4 className="font-medium text-gray-900">{session.title}</h4>
                              <p className="text-sm text-gray-600">by {session.instructorName}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold text-purple-600">{session.bookingRate.toFixed(1)}% booked</p>
                              <p className="text-sm text-gray-500">${session.revenue} revenue</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Reports Tab */}
              {activeTab === 'reports' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Platform Reports</h2>
                  
                  <div className="grid md:grid-cols-2 gap-8">
                    {/* Monthly Growth */}
                    <div className="border border-gray-200 rounded-lg p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Growth</h3>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">New Users</span>
                          <span className="font-semibold text-green-600">+{getAllUsers().length}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Sessions Conducted</span>
                          <span className="font-semibold text-blue-600">{sessions.length}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Revenue Generated</span>
                          <span className="font-semibold text-purple-600">$12,500</span>
                        </div>
                      </div>
                    </div>

                    {/* User Satisfaction */}
                    <div className="border border-gray-200 rounded-lg p-6">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">User Satisfaction</h3>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Average Rating</span>
                          <div className="flex items-center space-x-1">
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            <span className="font-semibold">4.8/5</span>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Completion Rate</span>
                          <span className="font-semibold text-green-600">92%</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Return Customers</span>
                          <span className="font-semibold text-blue-600">78%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default AdminDashboard;