import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Bell, 
  Calendar, 
  MessageCircle, 
  Users, 
  CreditCard, 
  User, 
  Video,
  Star,
  Clock,
  MapPin
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import DashboardNavbar from '../../components/DashboardNavbar';

const CustomerDashboard: React.FC = () => {
  const { user, updateProfile } = useAuth();
  const { sessions, consultancies, communities, meetings, bookSession, createConsultancy, joinCommunity, sendMessage, leaveCommunity, getInstructors } = useData();
  const [activeTab, setActiveTab] = useState('alerts');
  const [selectedCommunity, setSelectedCommunity] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [selectedInstructor, setSelectedInstructor] = useState('');
  const [consultancyData, setConsultancyData] = useState({
    type: 'online' as 'online' | 'offline',
    scheduledDate: '',
    notes: ''
  });

  const subscriptionTiers = {
    Silver: { 
      price: 29, 
      features: ['1 free offline session/month', 'Community access', 'Basic support'],
      color: 'from-gray-400 to-gray-600'
    },
    Gold: { 
      price: 59, 
      features: ['Silver benefits', 'Personalized instructor chat', 'Priority booking'],
      color: 'from-yellow-400 to-yellow-600'
    },
    Platinum: { 
      price: 99, 
      features: ['Gold benefits', '5+ offline sessions (2 free)', 'Personal coach', '24/7 support'],
      color: 'from-purple-400 to-purple-600'
    }
  };

  const handleBookSession = (sessionId: string) => {
    if (user) {
      const success = bookSession(sessionId, user.id);
      if (success) {
        alert('Session booked successfully!');
        window.location.reload(); // Refresh to show updated data
      } else {
        alert('Session is full or booking failed.');
      }
    }
  };

  const handleJoinCommunity = (communityId: string) => {
    if (user) {
      joinCommunity(communityId, user.id);
      alert('Joined community successfully!');
      window.location.reload(); // Refresh to show updated data
    }
  };

  const handleSendMessage = (communityId: string) => {
    if (user && newMessage.trim()) {
      sendMessage(communityId, {
        userId: user.id,
        userName: user.name,
        content: newMessage
      });
      setNewMessage('');
    }
  };

  const handleLeaveCommunity = (communityId: string) => {
    if (user) {
      leaveCommunity(communityId, user.id);
      alert('Left community successfully!');
      window.location.reload(); // Refresh to show updated data
    }
  };

  const handleUpgradeSubscription = (tier: string) => {
    if (user) {
      updateProfile({ subscription: tier as 'Silver' | 'Gold' | 'Platinum' });
      alert(`Upgraded to ${tier} successfully!`);
    }
  };

  const handleBookConsultancy = () => {
    if (user && selectedInstructor && consultancyData.scheduledDate) {
      createConsultancy({
        customerId: user.id,
        instructorId: selectedInstructor,
        type: consultancyData.type,
        status: 'pending',
        scheduledDate: consultancyData.scheduledDate,
        notes: consultancyData.notes
      });
      setSelectedInstructor('');
      setConsultancyData({
        type: 'online',
        scheduledDate: '',
        notes: ''
      });
      alert('Consultancy booked successfully!');
      window.location.reload(); // Refresh to show updated data
    }
  };

  const getInstructorName = (instructorId: string) => {
    const instructor = getInstructors().find((inst: any) => inst.id === instructorId);
    return instructor ? instructor.name : 'Unknown Instructor';
  };

  const tabs = [
    { id: 'alerts', name: 'Alerts', icon: Bell },
    { id: 'sessions', name: 'Sessions', icon: Calendar },
    { id: 'consultancies', name: 'Consultancies', icon: MessageCircle },
    { id: 'community', name: 'Community', icon: Users },
    { id: 'subscriptions', name: 'Subscriptions', icon: CreditCard },
    { id: 'profile', name: 'Profile', icon: User },
    { id: 'meetings', name: 'Meetings', icon: Video }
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome, {user?.name}!</h1>
          <p className="text-gray-600">Manage your mental wellness journey</p>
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
              {/* Alerts Tab */}
              {activeTab === 'alerts' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Alerts & Reminders</h2>
                  <div className="space-y-4">
                    <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
                      <div className="flex">
                        <Bell className="w-5 h-5 text-blue-400 mt-0.5 mr-3" />
                        <div>
                          <h3 className="text-sm font-medium text-blue-800">Upcoming Session</h3>
                          <p className="text-sm text-blue-700">You have a mindfulness session tomorrow at 2:00 PM</p>
                        </div>
                      </div>
                    </div>
                    <div className="bg-green-50 border-l-4 border-green-400 p-4 rounded">
                      <div className="flex">
                        <MessageCircle className="w-5 h-5 text-green-400 mt-0.5 mr-3" />
                        <div>
                          <h3 className="text-sm font-medium text-green-800">Consultancy Reminder</h3>
                          <p className="text-sm text-green-700">Your monthly consultancy is due next week</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Sessions Tab */}
              {activeTab === 'sessions' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Available Sessions</h2>
                  
                  {sessions.length === 0 ? (
                    <div className="text-center py-12">
                      <Calendar className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-600 mb-2">No Sessions Available</h3>
                      <p className="text-gray-500">Check back later for new sessions from our instructors.</p>
                    </div>
                  ) : (
                  <div className="grid md:grid-cols-2 gap-6">
                    {sessions.map((session) => (
                      <div key={session.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-gray-500">Session ID: {session.id}</span>
                          <span className="text-xs text-gray-500">
                            Instructor: {getInstructorName(session.instructorId)}
                          </span>
                        </div>
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900">{session.title}</h3>
                            <p className="text-sm text-gray-600">by {getInstructorName(session.instructorId)}</p>
                          </div>
                          <div className="flex items-center space-x-1 text-yellow-500">
                            <Star className="w-4 h-4 fill-current" />
                            <span className="text-sm">4.8</span>
                          </div>
                        </div>
                        
                        <p className="text-gray-700 mb-4">{session.description}</p>
                        
                        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-4 h-4" />
                            <span>{session.date}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="w-4 h-4" />
                            <span>{session.time}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MapPin className="w-4 h-4" />
                            <span>{session.type}</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-bold text-purple-600">${session.price}</span>
                          {session.currentParticipants.includes(user?.id || '') ? (
                            <span className="bg-green-100 text-green-800 px-4 py-2 rounded-lg font-semibold">
                              Booked ✓
                            </span>
                          ) : session.currentParticipants.length >= session.maxParticipants ? (
                            <span className="bg-red-100 text-red-800 px-4 py-2 rounded-lg font-semibold">
                              Full
                            </span>
                          ) : (
                            <button
                              onClick={() => handleBookSession(session.id)}
                              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-200"
                            >
                              Book Session
                            </button>
                          )}
                        </div>
                        
                        <div className="mt-2 text-sm text-gray-500">
                          {session.currentParticipants.length}/{session.maxParticipants} participants
                        </div>
                      </div>
                    ))}
                  </div>
                  )}
                </div>
              )}

              {/* Consultancies Tab */}
              {activeTab === 'consultancies' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Consultancies</h2>
                  <div className="bg-gray-50 p-6 rounded-lg mb-6">
                    <h3 className="text-lg font-semibold mb-4">Book a Consultancy</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <select 
                        value={selectedInstructor}
                        onChange={(e) => setSelectedInstructor(e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                      >
                        <option>Select Instructor</option>
                        {getInstructors().map((instructor: any) => (
                          <option key={instructor.id} value={instructor.id}>
                            {instructor.name}
                          </option>
                        ))}
                      </select>
                      <select 
                        value={consultancyData.type}
                        onChange={(e) => setConsultancyData({...consultancyData, type: e.target.value as 'online' | 'offline'})}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                      >
                        <option>Session Type</option>
                        <option value="online">Online</option>
                        <option value="offline">Offline</option>
                      </select>
                      <input
                        type="date"
                        value={consultancyData.scheduledDate}
                        onChange={(e) => setConsultancyData({...consultancyData, scheduledDate: e.target.value})}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                      />
                      <button 
                        onClick={handleBookConsultancy}
                        className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-200"
                      >
                        Book Now
                      </button>
                    </div>
                    <textarea
                      placeholder="Additional notes (optional)"
                      value={consultancyData.notes}
                      onChange={(e) => setConsultancyData({...consultancyData, notes: e.target.value})}
                      className="w-full mt-4 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                      rows={3}
                    />
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Your Consultancies</h3>
                    {consultancies.filter(c => c.customerId === user?.id).length === 0 ? (
                      <div className="text-center py-8 text-gray-500">
                        No consultancies booked yet.
                      </div>
                    ) : (
                      consultancies.filter(c => c.customerId === user?.id).map((consultancy) => (
                        <div key={consultancy.id} className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium">Consultancy with {getInstructorName(consultancy.instructorId)}</p>
                              <p className="text-sm text-gray-600">{consultancy.scheduledDate}</p>
                              <p className="text-sm text-gray-500">{consultancy.type} session</p>
                              {consultancy.notes && (
                                <p className="text-sm text-gray-600 mt-1">Notes: {consultancy.notes}</p>
                              )}
                            </div>
                            <span className={`px-3 py-1 rounded-full text-sm ${
                              consultancy.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                              consultancy.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                              'bg-gray-100 text-gray-800'
                            }`}>
                              {consultancy.status}
                            </span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* Community Tab */}
              {activeTab === 'community' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Communities</h2>
                  
                  {communities.length === 0 ? (
                    <div className="text-center py-12">
                      <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-600 mb-2">No Communities Available</h3>
                      <p className="text-gray-500">Communities will appear here when instructors create them.</p>
                    </div>
                  ) : (
                  <div className="grid md:grid-cols-2 gap-6">
                    {communities.map((community) => (
                      <div key={community.id} className="border border-gray-200 rounded-lg p-6">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-gray-500">Community ID: {community.id}</span>
                          <span className="text-xs text-gray-500">
                            {community.messages.length} messages
                          </span>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">{community.name}</h3>
                        <p className="text-gray-600 mb-4">{community.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-500">{community.members.length} members</span>
                          {community.members.includes(user?.id || '') ? (
                            <div className="flex space-x-2">
                              <button
                                onClick={() => setSelectedCommunity(community.id)}
                                className="bg-green-600 text-white px-3 py-1 rounded text-sm"
                              >
                                Chat
                              </button>
                              <button
                                onClick={() => handleLeaveCommunity(community.id)}
                                className="bg-red-600 text-white px-3 py-1 rounded text-sm"
                              >
                                Leave
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => handleJoinCommunity(community.id)}
                              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-200"
                            >
                              Join
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  )}

                  {/* Community Chat */}
                  {selectedCommunity && (
                    <div className="mt-8 border border-gray-200 rounded-lg p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold">
                          {communities.find(c => c.id === selectedCommunity)?.name} Chat
                        </h3>
                        <button
                          onClick={() => setSelectedCommunity(null)}
                          className="text-gray-500 hover:text-gray-700"
                        >
                          Close
                        </button>
                      </div>
                      
                      <div className="h-64 overflow-y-auto border border-gray-200 rounded p-4 mb-4 bg-gray-50">
                        {communities.find(c => c.id === selectedCommunity)?.messages.map((message) => (
                          <div key={message.id} className="mb-2">
                            <span className="font-medium text-sm text-purple-600">{message.userName}: </span>
                            <span className="text-sm">{message.content}</span>
                            <div className="text-xs text-gray-400">
                              {new Date(message.timestamp).toLocaleString()}
                            </div>
                          </div>
                        ))}
                        {communities.find(c => c.id === selectedCommunity)?.messages.length === 0 && (
                          <div className="text-center text-gray-500 py-8">
                            No messages yet. Start the conversation!
                          </div>
                        )}
                      </div>
                      
                      <div className="flex space-x-2">
                        <input
                          type="text"
                          value={newMessage}
                          onChange={(e) => setNewMessage(e.target.value)}
                          placeholder="Type your message..."
                          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(selectedCommunity)}
                        />
                        <button
                          onClick={() => handleSendMessage(selectedCommunity)}
                          className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg"
                        >
                          Send
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Subscriptions Tab */}
              {activeTab === 'subscriptions' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Subscription Plans</h2>
                  <div className="grid md:grid-cols-3 gap-6">
                    {Object.entries(subscriptionTiers).map(([tier, details]) => (
                      <div key={tier} className={`border-2 rounded-lg p-6 ${
                        user?.subscription === tier ? 'border-purple-600 bg-purple-50' : 'border-gray-200'
                      }`}>
                        <div className={`w-full h-2 bg-gradient-to-r ${details.color} rounded-t-lg mb-4`}></div>
                        <div className="text-center mb-6">
                          <h3 className="text-xl font-bold text-gray-900">{tier}</h3>
                          <p className="text-3xl font-bold text-purple-600">${details.price}</p>
                          <p className="text-gray-500">per month</p>
                        </div>
                        
                        <ul className="space-y-3 mb-6">
                          {details.features.map((feature, index) => (
                            <li key={index} className="flex items-center space-x-2">
                              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              <span className="text-sm text-gray-700">{feature}</span>
                            </li>
                          ))}
                        </ul>
                        
                        <button
                          onClick={() => handleUpgradeSubscription(tier)}
                          className={`w-full py-3 px-4 rounded-lg font-semibold transition-all duration-200 ${
                            user?.subscription === tier
                              ? 'bg-green-600 text-white cursor-default'
                              : `bg-gradient-to-r ${details.color} text-white hover:shadow-lg`
                          }`}
                          disabled={user?.subscription === tier}
                        >
                          {user?.subscription === tier ? 'Current Plan' : 'Upgrade'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Profile Tab */}
              {activeTab === 'profile' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Profile Settings</h2>
                  <div className="space-y-6">
                    <div className="flex items-center space-x-6">
                      <div className="w-24 h-24 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                        {user?.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{user?.name}</h3>
                        <p className="text-gray-600">{user?.email}</p>
                        <p className="text-sm text-gray-500">Member since {new Date(user?.joinedAt || '').toLocaleDateString()}</p>
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                        <input
                          type="text"
                          value={user?.name || ''}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                          readOnly
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                        <input
                          type="email"
                          value={user?.email || ''}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                          readOnly
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Mobile</label>
                        <input
                          type="tel"
                          value={user?.mobile || ''}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                          readOnly
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
                        <input
                          type="number"
                          value={user?.age || ''}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                          readOnly
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Meetings Tab */}
              {activeTab === 'meetings' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Meetings</h2>
                  <div className="space-y-4">
                    {meetings.filter(m => m.participants.includes(user?.id || '')).length === 0 ? (
                      <div className="text-center py-12">
                        <Video className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-gray-600 mb-2">No Meetings Scheduled</h3>
                        <p className="text-gray-500">Meeting invitations will appear here when instructors schedule them.</p>
                      </div>
                    ) : (
                      meetings.filter(m => m.participants.includes(user?.id || '')).map((meeting) => (
                        <div key={meeting.id} className="border border-gray-200 rounded-lg p-6">
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="text-lg font-semibold text-gray-900">{meeting.title}</h3>
                              <p className="text-sm text-gray-600">
                                Instructor: {getInstructorName(meeting.instructorId)}
                              </p>
                              <p className="text-sm text-gray-600">Scheduled: {new Date(meeting.scheduledDate).toLocaleString()}</p>
                            </div>
                            <a
                              href={meeting.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-200 flex items-center space-x-2"
                            >
                              <Video className="w-4 h-4" />
                              <span>Join Meeting</span>
                            </a>
                          </div>
                        </div>
                      ))
                    )}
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

export default CustomerDashboard;