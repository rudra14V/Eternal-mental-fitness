import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Session {
  id: string;
  instructorId: string;
  instructorName: string;
  title: string;
  description: string;
  date: string;
  time: string;
  duration: number;
  type: 'online' | 'offline';
  maxParticipants: number;
  currentParticipants: string[];
  price: number;
}

export interface Consultancy {
  id: string;
  customerId: string;
  instructorId: string;
  type: 'online' | 'offline';
  status: 'pending' | 'confirmed' | 'completed';
  scheduledDate: string;
  notes: string;
  createdAt: string;
}

export interface Community {
  id: string;
  name: string;
  description: string;
  members: string[];
  messages: Message[];
  createdAt: string;
}

export interface Message {
  id: string;
  userId: string;
  userName: string;
  content: string;
  timestamp: string;
}

export interface Meeting {
  id: string;
  instructorId: string;
  title: string;
  link: string;
  scheduledDate: string;
  participants: string[];
  createdAt: string;
}

interface DataContextType {
  sessions: Session[];
  consultancies: Consultancy[];
  communities: Community[];
  meetings: Meeting[];
  bookSession: (sessionId: string, userId: string) => boolean;
  createConsultancy: (consultancy: Omit<Consultancy, 'id' | 'createdAt'>) => void;
  joinCommunity: (communityId: string, userId: string) => void;
  sendMessage: (communityId: string, message: Omit<Message, 'id' | 'timestamp'>) => void;
  createMeeting: (meeting: Omit<Meeting, 'id' | 'createdAt'>) => void;
  getInstructors: () => any[];
  getCustomers: () => any[];
  createSession: (session: Omit<Session, 'id' | 'currentParticipants'>) => void;
  leaveCommunity: (communityId: string, userId: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [consultancies, setConsultancies] = useState<Consultancy[]>([]);
  const [communities, setCommunities] = useState<Community[]>([]);
  const [meetings, setMeetings] = useState<Meeting[]>([]);

  useEffect(() => {
    // Load data from localStorage
    const savedSessions = localStorage.getItem('eternalSessions');
    const savedConsultancies = localStorage.getItem('eternalConsultancies');
    const savedCommunities = localStorage.getItem('eternalCommunities');
    const savedMeetings = localStorage.getItem('eternalMeetings');

    // Initialize with empty arrays if no data exists
    setSessions(savedSessions ? JSON.parse(savedSessions) : []);
    setConsultancies(savedConsultancies ? JSON.parse(savedConsultancies) : []);
    setCommunities(savedCommunities ? JSON.parse(savedCommunities) : []);
    setMeetings(savedMeetings ? JSON.parse(savedMeetings) : []);
  }, []);

  // Save data to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('eternalSessions', JSON.stringify(sessions));
  }, [sessions]);

  useEffect(() => {
    localStorage.setItem('eternalConsultancies', JSON.stringify(consultancies));
  }, [consultancies]);

  useEffect(() => {
    localStorage.setItem('eternalCommunities', JSON.stringify(communities));
  }, [communities]);

  useEffect(() => {
    localStorage.setItem('eternalMeetings', JSON.stringify(meetings));
  }, [meetings]);

  const bookSession = (sessionId: string, userId: string): boolean => {
    const session = sessions.find(s => s.id === sessionId);
    if (session && session.currentParticipants.length < session.maxParticipants) {
      const updatedSessions = sessions.map(s => 
        s.id === sessionId 
          ? { ...s, currentParticipants: [...s.currentParticipants, userId] }
          : s
      );
      setSessions(updatedSessions);
      return true;
    }
    return false;
  };

  const createConsultancy = (consultancy: Omit<Consultancy, 'id' | 'createdAt'>) => {
    const newConsultancy = {
      ...consultancy,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    const updatedConsultancies = [...consultancies, newConsultancy];
    setConsultancies(updatedConsultancies);
  };

  const joinCommunity = (communityId: string, userId: string) => {
    const updatedCommunities = communities.map(c => 
      c.id === communityId && !c.members.includes(userId)
        ? { ...c, members: [...c.members, userId] }
        : c
    );
    setCommunities(updatedCommunities);
  };

  const sendMessage = (communityId: string, message: Omit<Message, 'id' | 'timestamp'>) => {
    const newMessage = {
      ...message,
      id: Date.now().toString(),
      timestamp: new Date().toISOString()
    };
    
    const updatedCommunities = communities.map(c => 
      c.id === communityId
        ? { ...c, messages: [...c.messages, newMessage] }
        : c
    );
    setCommunities(updatedCommunities);
  };

  const createMeeting = (meeting: Omit<Meeting, 'id' | 'createdAt'>) => {
    const newMeeting = {
      ...meeting,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    const updatedMeetings = [...meetings, newMeeting];
    setMeetings(updatedMeetings);
  };

  const getInstructors = () => {
    const users = JSON.parse(localStorage.getItem('eternalUsers') || '[]');
    return users.filter((u: any) => u.userType === 'Instructor');
  };

  const getCustomers = () => {
    const users = JSON.parse(localStorage.getItem('eternalUsers') || '[]');
    return users.filter((u: any) => u.userType === 'Customer');
  };

  const createSession = (sessionData: Omit<Session, 'id' | 'currentParticipants'>) => {
    const newSession = {
      ...sessionData,
      id: Date.now().toString(),
      currentParticipants: []
    };
    const updatedSessions = [...sessions, newSession];
    setSessions(updatedSessions);
  };

  const leaveCommunity = (communityId: string, userId: string) => {
    const updatedCommunities = communities.map(c => 
      c.id === communityId
        ? { ...c, members: c.members.filter(id => id !== userId) }
        : c
    );
    setCommunities(updatedCommunities);
  };

  return (
    <DataContext.Provider value={{
      sessions,
      consultancies,
      communities,
      meetings,
      bookSession,
      createConsultancy,
      joinCommunity,
      sendMessage,
      createMeeting,
      getInstructors,
      getCustomers,
      createSession,
      leaveCommunity
    }}>
      {children}
    </DataContext.Provider>
  );
};