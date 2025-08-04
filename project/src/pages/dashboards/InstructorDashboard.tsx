import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  MessageCircle, 
  Users, 
  User, 
  Video,
  Star,
  Clock,
  FileText,
  Plus
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import DashboardNavbar from '../../components/DashboardNavbar';

const InstructorDashboard: React.FC = () => {
  const { user } = useAuth();
  const { sessions, consultancies, communities, meetings, createMeeting, sendMessage, createSession, createConsultancy } = useData();
  const [activeTab, setActiveTab] = useState('profile');
  const [newMeetingData, setNewMeetingData] = useState({
    title: '',
    link: '',
    scheduledDate: ''
  });
  const [selectedCommunity, setSelectedCommunity] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [newSessionData, setNewSessionData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    duration: 60,
    type: 'online' as 'online' | 'offline',
    maxParticipants: 20,
    price: 50
  });
  const [newConsultancyData, setNewConsultancyData] = useState({
    date: '',
    time: '',
    type: 'online' as 'online' | 'offline',
    notes: ''
  });

  const handleCreateMeeting = () => {
    if (user && newMeetingData.title && newMeetingData.link && newMeetingData.scheduledDate) {
      createMeeting({
        instructorId: user.id,
        title: newMeetingData.title,
        link: newMeetingData.link,
        scheduledDate: newMeetingData.scheduledDate,
        participants: [] // Will be populated when customers join
      });
      setNewMeetingData({ title: '', link: '', scheduledDate: '' });
      alert('Meeting created successfully!');
    }
  };

  const handleCreateSession = () => {
    if (user && newSessionData.title && newSessionData.date && newSessionData.time) {
      createSession({
        instructorId: user.id,
        instructorName: user.name,
        ...newSessionData
      });
      setNewSessionData({
        title: '',
        description: '',
        date: '',
        time: '',
        duration: 60,
        type: 'online',
        maxParticipants: 20,
        price: 50
      });
      alert('Session created successfully!');
    }
  };

  const handleCreateConsultancy = () => {
    if (user && newConsultancyData.date && newConsultancyData.time) {
      createConsultancy({
        customerId: '', // Will be filled when customer books
        instructorId: user.id,
        type: newConsultancyData.type,
        status: 'pending',
        scheduledDate: `${newConsultancyData.date} ${newConsultancyData.time}`,
        notes: newConsultancyData.notes
      });
      setNewConsultancyData({
        date: '',
        time: '',
        type: 'online',
        notes: ''
      });
      alert('Consultancy slot created successfully!');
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

  const getFeedback = () => {
    return JSON.parse(localStorage.getItem('eternalFeedback') || '[]');
  };

  const tabs = [
    { id: 'profile', name: 'Profile', icon: User },
    { id: 'sessions', name: 'Sessions', icon: Calendar },
    { id: 'consultancies', name: 'Consultancies', icon: MessageCircle },
    { id: 'community', name: 'Community', icon: Users },
    { id: 'meetings', name: 'Meetings', icon: Video },
    { id: 'remarks', name: 'Remarks', icon: FileText }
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Instructor Dashboard</h1>
          <p className="text-gray-600">Welcome back, {user?.name}!</p>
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
              {/* Profile Tab */}
              {activeTab === 'profile' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Instructor Profile</h2>
                  <div className="space-y-6">
                    <div className="flex items-center space-x-6">
                      <div className="w-24 h-24 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                        {user?.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{user?.name}</h3>
                        <p className="text-gray-600">{user?.email}</p>
                        <p className="text-sm text-gray-500">Instructor since {new Date(user?.joinedAt || '').toLocaleDateString()}</p>
                        <div className="flex items-center space-x-1 mt-2">
                          <Star className="w-4 h-4 text-yellow-500 fill-current" />
                          <span className="text-sm text-gray-600">4.8 rating</span>
                        </div>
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
                        <label className="block text-sm font-medium text-gray-700 mb-2">Specialization</label>
                        <input
                          type="text"
                          value="Mental Wellness & Mindfulness"
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                          readOnly
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Sessions Tab */}
              {activeTab === 'sessions' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Sessions</h2>
                  
                  {/* Create Session Form */}
                  <div className="bg-gray-50 p-6 rounded-lg mb-8">
                    <h3 className="text-lg font-semibold mb-4 flex items-center space-x-2">
                      <Plus className="w-5 h-5" />
                      <span>Create New Session</span>
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Session Title"
                        value={newSessionData.title}
                        onChange={(e) => setNewSessionData({...newSessionData, title: e.target.value})}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                      />
                      <textarea
                        placeholder="Session Description"
                        value={newSessionData.description}
                        onChange={(e) => setNewSessionData({...newSessionData, description: e.target.value})}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                      />
                      <input
                        type="date"
                        value={newSessionData.date}
                        onChange={(e) => setNewSessionData({...newSessionData, date: e.target.value})}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                      />
                      <input
                        type="time"
                        value={newSessionData.time}
                        onChange={(e) => setNewSessionData({...newSessionData, time: e.target.value})}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                      />
                      <select
                        value={newSessionData.type}
                        onChange={(e) => setNewSessionData({...newSessionData, type: e.target.value as 'online' | 'offline'})}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                      >
                        <option value="online">Online</option>
                        <option value="offline">Offline</option>
                      </select>
                      <input
                        type="number"
                        placeholder="Max Participants"
                        value={newSessionData.maxParticipants}
                        onChange={(e) => setNewSessionData({...newSessionData, maxParticipants: parseInt(e.target.value)})}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                      />
                      <input
                        type="number"
                        placeholder="Price ($)"
                        value={newSessionData.price}
                        onChange={(e) => setNewSessionData({...newSessionData, price: parseInt(e.target.value)})}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                      />
                      <button
                        onClick={handleCreateSession}
                        className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-200"
                      >
                        Create Session
                      </button>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold">Your Sessions</h3>
                    {sessions.filter(s => s.instructorId === user?.id).map((session) => (
                      <div key={session.id} className="border border-gray-200 rounded-lg p-6">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-gray-500">Session ID: {session.id}</span>
                          <span className="text-xs text-gray-500">
                            Created: {new Date(session.id).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900">{session.title}</h3>
                            <p className="text-gray-600">{session.description}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold text-purple-600">${session.price}</p>
                            <p className="text-sm text-gray-500">{session.type}</p>
                          </div>
                        </div>
                        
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
                            <Users className="w-4 h-4" />
                            <span>{session.currentParticipants.length}/{session.maxParticipants}</span>
                          </div>
                        </div>
                        
                        {session.currentParticipants.length > 0 && (
                          <div>
                            <h4 className="font-medium text-gray-900 mb-2">
                              Registered Participants ({session.currentParticipants.length}):
                            </h4>
                            <div className="text-sm text-gray-600">
                              {session.currentParticipants.map((participantId) => {
                                const users = JSON.parse(localStorage.getItem('eternalUsers') || '[]');
                                const participant = users.find((u: any) => u.id === participantId);
                                return (
                                  <span key={participantId} className="inline-block bg-blue-100 text-blue-800 px-2 py-1 rounded mr-2 mb-1">
                                    {participant ? participant.name : `User ${participantId}`}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                    
                    {sessions.filter(s => s.instructorId === user?.id).length === 0 && (
                      <div className="text-center py-8 text-gray-500">
                        No sessions scheduled yet.
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Consultancies Tab */}
              {activeTab === 'consultancies' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Consultancy Bookings</h2>
                  
                  {/* Create Consultancy Slot Form */}
                  <div className="bg-gray-50 p-6 rounded-lg mb-8">
                    <h3 className="text-lg font-semibold mb-4 flex items-center space-x-2">
                      <Plus className="w-5 h-5" />
                      <span>Create Consultancy Slot</span>
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <input
                        type="date"
                        value={newConsultancyData.date}
                        onChange={(e) => setNewConsultancyData({...newConsultancyData, date: e.target.value})}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                      />
                      <input
                        type="time"
                        value={newConsultancyData.time}
                        onChange={(e) => setNewConsultancyData({...newConsultancyData, time: e.target.value})}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                      />
                      <select
                        value={newConsultancyData.type}
                        onChange={(e) => setNewConsultancyData({...newConsultancyData, type: e.target.value as 'online' | 'offline'})}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                      >
                        <option value="online">Online</option>
                        <option value="offline">Offline</option>
                      </select>
                      <textarea
                        placeholder="Notes (optional)"
                        value={newConsultancyData.notes}
                        onChange={(e) => setNewConsultancyData({...newConsultancyData, notes: e.target.value})}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                      />
                      <button
                        onClick={handleCreateConsultancy}
                        className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-200 col-span-2"
                      >
                        Create Consultancy Slot
                      </button>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Your Consultancy Bookings</h3>
                    {consultancies.filter(c => c.instructorId === user?.id).map((consultancy) => (
                      <div key={consultancy.id} className="border border-gray-200 rounded-lg p-6">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-gray-500">Consultancy ID: {consultancy.id}</span>
                          <span className="text-xs text-gray-500">
                            Created: {new Date(consultancy.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-semibold text-gray-900">
                              {consultancy.customerId ? 
                                `Consultancy with ${(() => {
                                  const users = JSON.parse(localStorage.getItem('eternalUsers') || '[]');
                                  const customer = users.find((u: any) => u.id === consultancy.customerId);
                                  return customer ? customer.name : 'Unknown Customer';
                                })()}` : 
                                'Available Consultancy Slot'
                              }
                            </h3>
                            <p className="text-sm text-gray-600">Type: {consultancy.type}</p>
                            <p className="text-sm text-gray-600">Scheduled: {consultancy.scheduledDate}</p>
                            {consultancy.notes && (
                              <p className="text-sm text-gray-600 mt-2">Notes: {consultancy.notes}</p>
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
                    ))}
                    
                    {consultancies.filter(c => c.instructorId === user?.id).length === 0 && (
                      <div className="text-center py-8 text-gray-500">
                        No consultancy bookings yet.
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Community Tab */}
              {activeTab === 'community' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Community Participation</h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    {communities.map((community) => (
                      <div key={community.id} className="border border-gray-200 rounded-lg p-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">{community.name}</h3>
                        <p className="text-gray-600 mb-4">{community.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-500">{community.members.length} members</span>
                          <button
                            onClick={() => setSelectedCommunity(community.id)}
                            className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-200"
                          >
                            Participate
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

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
                          placeholder="Share your expertise..."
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

              {/* Meetings Tab */}
              {activeTab === 'meetings' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Meeting Management</h2>
                  
                  {/* Create Meeting Form */}
                  <div className="bg-gray-50 p-6 rounded-lg mb-8">
                    <h3 className="text-lg font-semibold mb-4 flex items-center space-x-2">
                      <Plus className="w-5 h-5" />
                      <span>Create New Meeting</span>
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Meeting Title"
                        value={newMeetingData.title}
                        onChange={(e) => setNewMeetingData({...newMeetingData, title: e.target.value})}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                      />
                      <input
                        type="url"
                        placeholder="Meeting Link (Zoom, Meet, etc.)"
                        value={newMeetingData.link}
                        onChange={(e) => setNewMeetingData({...newMeetingData, link: e.target.value})}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                      />
                      <input
                        type="datetime-local"
                        value={newMeetingData.scheduledDate}
                        onChange={(e) => setNewMeetingData({...newMeetingData, scheduledDate: e.target.value})}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                      />
                      <button
                        onClick={handleCreateMeeting}
                        className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-200"
                      >
                        Create Meeting
                      </button>
                    </div>
                  </div>
                  
                  {/* Existing Meetings */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Your Meetings</h3>
                    {meetings.filter(m => m.instructorId === user?.id).map((meeting) => (
                      <div key={meeting.id} className="border border-gray-200 rounded-lg p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900">{meeting.title}</h3>
                            <p className="text-sm text-gray-600">Scheduled: {new Date(meeting.scheduledDate).toLocaleString()}</p>
                            <p className="text-sm text-gray-500">
                              Participants: {meeting.participants.length}
                              {meeting.participants.length > 0 && (
                                <span className="ml-2">
                                  ({meeting.participants.map(pid => {
                                    const users = JSON.parse(localStorage.getItem('eternalUsers') || '[]');
                                    const participant = users.find((u: any) => u.id === pid);
                                    return participant ? participant.name : 'Unknown';
                                  }).join(', ')})
                                </span>
                              )}
                            </p>
                          </div>
                          <div className="flex space-x-2">
                            <a
                              href={meeting.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all duration-200 flex items-center space-x-2"
                            >
                              <Video className="w-4 h-4" />
                              <span>Start</span>
                            </a>
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    {meetings.filter(m => m.instructorId === user?.id).length === 0 && (
                      <div className="text-center py-8 text-gray-500">
                        No meetings created yet.
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Remarks Tab */}
              {activeTab === 'remarks' && (
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Feedback & Suggestions</h2>
                  <div className="space-y-4">
                    {getFeedback().filter((f: any) => f.type === 'suggestion').map((feedback: any) => (
                      <div key={feedback.id} className="border border-gray-200 rounded-lg p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="font-semibold text-gray-900">{feedback.subject}</h3>
                            <p className="text-sm text-gray-600">From: {feedback.name} ({feedback.email})</p>
                            <p className="text-sm text-gray-500">
                              {new Date(feedback.timestamp).toLocaleDateString()}
                            </p>
                          </div>
                          <span className="px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800">
                            {feedback.type}
                          </span>
                        </div>
                        <p className="text-gray-700">{feedback.message}</p>
                      </div>
                    ))}
                    
                    {getFeedback().filter((f: any) => f.type === 'suggestion').length === 0 && (
                      <div className="text-center py-8 text-gray-500">
                        No suggestions received yet.
                      </div>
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

export default InstructorDashboard;