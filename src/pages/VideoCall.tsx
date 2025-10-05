import React, { useState, useEffect } from 'react';
import { ArrowLeft, Mic, MicOff, Video, VideoOff, Phone, PhoneOff, Users, MessageSquare, Settings, Monitor, Hand, MoreVertical } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const VideoCall = ({ caseData, onNavigate }) => {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [isHandRaised, setIsHandRaised] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [showParticipants, setShowParticipants] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [chatMessage, setChatMessage] = useState('');
  const { user } = useAuth();

  // Mock participants data
  const participants = [
    { id: 1, name: 'John Smith', role: 'Complainant', isMuted: false, isVideoOff: false, isHandRaised: false },
    { id: 2, name: 'Sarah Johnson', role: 'Respondent', isMuted: true, isVideoOff: false, isHandRaised: false },
    { id: 3, name: 'Dr. Michael Brown', role: 'Mediator', isMuted: false, isVideoOff: false, isHandRaised: false }
  ];

  const chatMessages = [
    { id: 1, sender: 'Dr. Michael Brown', message: 'Welcome everyone to today\'s hearing.', timestamp: '10:00 AM' },
    { id: 2, sender: 'John Smith', message: 'Thank you, ready to proceed.', timestamp: '10:01 AM' },
    { id: 3, sender: 'Sarah Johnson', message: 'I\'m here and ready as well.', timestamp: '10:01 AM' }
  ];

  // Timer for call duration
  useEffect(() => {
    const timer = setInterval(() => {
      setCallDuration(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatDuration = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  const handleEndCall = () => {
    onNavigate('case-details');
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (chatMessage.trim()) {
      console.log('Sending message:', chatMessage);
      setChatMessage('');
    }
  };

  return (
    <div className="h-screen bg-gray-900 flex flex-col">
      {/* Header */}
      <div className="bg-gray-800 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => onNavigate('case-details')}
            className="text-gray-400 hover:text-white"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-white font-semibold">
              {caseData?.title || 'Contract Dispute - ABC Corp vs XYZ Ltd'}
            </h1>
            <p className="text-gray-400 text-sm">
              Case ID: {caseData?.id || 'CASE-001'} • Duration: {formatDuration(callDuration)}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setShowParticipants(!showParticipants)}
            className="text-gray-400 hover:text-white flex items-center space-x-2"
          >
            <Users className="w-5 h-5" />
            <span>{participants.length}</span>
          </button>
          <button className="text-gray-400 hover:text-white">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex">
        {/* Video Area */}
        <div className="flex-1 relative">
          {/* Main Video */}
          <div className="h-full bg-gray-800 flex items-center justify-center relative">
            <div className="w-full h-full bg-gradient-to-br from-indigo-900 to-purple-900 flex items-center justify-center">
              <div className="text-center">
                <div className="w-32 h-32 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl font-bold text-white">
                    {user?.name?.charAt(0) || 'U'}
                  </span>
                </div>
                <p className="text-white text-xl font-semibold">{user?.name || 'User'}</p>
                <p className="text-gray-300">{user?.role || 'Participant'}</p>
              </div>
            </div>

            {/* Video Controls Overlay */}
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
              <div className="flex items-center space-x-4 bg-gray-800 bg-opacity-90 rounded-full px-6 py-3">
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className={`p-3 rounded-full transition-colors ${
                    isMuted ? 'bg-red-600 hover:bg-red-700' : 'bg-gray-600 hover:bg-gray-700'
                  }`}
                >
                  {isMuted ? <MicOff className="w-5 h-5 text-white" /> : <Mic className="w-5 h-5 text-white" />}
                </button>

                <button
                  onClick={() => setIsVideoOff(!isVideoOff)}
                  className={`p-3 rounded-full transition-colors ${
                    isVideoOff ? 'bg-red-600 hover:bg-red-700' : 'bg-gray-600 hover:bg-gray-700'
                  }`}
                >
                  {isVideoOff ? <VideoOff className="w-5 h-5 text-white" /> : <Video className="w-5 h-5 text-white" />}
                </button>

                <button
                  onClick={() => setIsScreenSharing(!isScreenSharing)}
                  className={`p-3 rounded-full transition-colors ${
                    isScreenSharing ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-600 hover:bg-gray-700'
                  }`}
                >
                  <Monitor className="w-5 h-5 text-white" />
                </button>

                <button
                  onClick={() => setIsHandRaised(!isHandRaised)}
                  className={`p-3 rounded-full transition-colors ${
                    isHandRaised ? 'bg-yellow-600 hover:bg-yellow-700' : 'bg-gray-600 hover:bg-gray-700'
                  }`}
                >
                  <Hand className="w-5 h-5 text-white" />
                </button>

                <button
                  onClick={() => setShowChat(!showChat)}
                  className="p-3 rounded-full bg-gray-600 hover:bg-gray-700 transition-colors"
                >
                  <MessageSquare className="w-5 h-5 text-white" />
                </button>

                <button
                  onClick={handleEndCall}
                  className="p-3 rounded-full bg-red-600 hover:bg-red-700 transition-colors"
                >
                  <PhoneOff className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>
          </div>

          {/* Participant Videos */}
          <div className="absolute top-4 right-4 space-y-2">
            {participants.filter(p => p.name !== user?.name).map((participant) => (
              <div key={participant.id} className="w-48 h-36 bg-gray-700 rounded-lg overflow-hidden relative">
                <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-gray-600 rounded-full flex items-center justify-center mx-auto mb-2">
                      <span className="text-lg font-bold text-white">
                        {participant.name.charAt(0)}
                      </span>
                    </div>
                    <p className="text-white text-sm font-medium">{participant.name}</p>
                    <p className="text-gray-300 text-xs">{participant.role}</p>
                  </div>
                </div>
                
                {/* Participant Status Indicators */}
                <div className="absolute bottom-2 left-2 flex space-x-1">
                  {participant.isMuted && (
                    <div className="bg-red-600 rounded-full p-1">
                      <MicOff className="w-3 h-3 text-white" />
                    </div>
                  )}
                  {participant.isHandRaised && (
                    <div className="bg-yellow-600 rounded-full p-1">
                      <Hand className="w-3 h-3 text-white" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Sidebar */}
        {showChat && (
          <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
            <div className="p-4 border-b border-gray-200">
              <h3 className="font-semibold text-gray-900">Chat</h3>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {chatMessages.map((msg) => (
                <div key={msg.id} className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-sm text-gray-900">{msg.sender}</span>
                    <span className="text-xs text-gray-500">{msg.timestamp}</span>
                  </div>
                  <p className="text-gray-700 text-sm">{msg.message}</p>
                </div>
              ))}
            </div>

            <div className="p-4 border-t border-gray-200">
              <form onSubmit={handleSendMessage} className="flex space-x-2">
                <input
                  type="text"
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
                />
                <button
                  type="submit"
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors text-sm"
                >
                  Send
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Participants Sidebar */}
        {showParticipants && (
          <div className="w-80 bg-white border-l border-gray-200">
            <div className="p-4 border-b border-gray-200">
              <h3 className="font-semibold text-gray-900">Participants ({participants.length})</h3>
            </div>
            
            <div className="p-4 space-y-3">
              {participants.map((participant) => (
                <div key={participant.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium">{participant.name.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">{participant.name}</p>
                      <p className="text-xs text-gray-600">{participant.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    {participant.isMuted && <MicOff className="w-4 h-4 text-red-500" />}
                    {participant.isVideoOff && <VideoOff className="w-4 h-4 text-red-500" />}
                    {participant.isHandRaised && <Hand className="w-4 h-4 text-yellow-500" />}
                    <button className="text-gray-400 hover:text-gray-600">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Recording Indicator */}
      <div className="absolute top-20 left-6">
        <div className="bg-red-600 text-white px-3 py-1 rounded-full flex items-center space-x-2 text-sm">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          <span>Recording</span>
        </div>
      </div>
    </div>
  );
};

export default VideoCall;