import React, { useState } from 'react';
import { ArrowLeft, Calendar, Clock, Users, FileText, MessageSquare, Video, Phone, Download, Upload, Eye, AlertCircle, CheckCircle, XCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const CaseDetails = ({ caseData, onNavigate }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [newMessage, setNewMessage] = useState('');
  const { user } = useAuth();

  // Mock case data if not provided
  const mockCase = {
    id: 'CASE-001',
    title: 'Contract Dispute - ABC Corp vs XYZ Ltd',
    description: 'Dispute regarding breach of service contract terms and payment delays between ABC Corporation and XYZ Limited.',
    status: 'in_mediation',
    priority: 'high',
    createdAt: '2024-01-10',
    updatedAt: '2024-01-15',
    parties: [
      { id: 1, name: 'John Smith', role: 'Complainant', email: 'john@abccorp.com' },
      { id: 2, name: 'Sarah Johnson', role: 'Respondent', email: 'sarah@xyzltd.com' }
    ],
    mediator: { id: 3, name: 'Dr. Michael Brown', email: 'michael@lexodr.com', rating: 4.8 },
    timeline: [
      { date: '2024-01-10', event: 'Case Created', description: 'Initial dispute filed by John Smith' },
      { date: '2024-01-11', event: 'Mediator Assigned', description: 'Dr. Michael Brown assigned as mediator' },
      { date: '2024-01-12', event: 'Documents Uploaded', description: 'Contract documents and evidence submitted' },
      { date: '2024-01-15', event: 'Hearing Scheduled', description: 'Video hearing scheduled for January 20, 2024' }
    ],
    documents: [
      { id: 1, name: 'Service_Contract.pdf', size: '2.4 MB', uploadedBy: 'John Smith', uploadedAt: '2024-01-12' },
      { id: 2, name: 'Payment_Records.xlsx', size: '1.8 MB', uploadedBy: 'Sarah Johnson', uploadedAt: '2024-01-13' },
      { id: 3, name: 'Email_Correspondence.pdf', size: '3.2 MB', uploadedBy: 'John Smith', uploadedAt: '2024-01-14' }
    ],
    messages: [
      { id: 1, sender: 'Dr. Michael Brown', content: 'Welcome to the mediation process. I\'ve reviewed the initial documents and would like to schedule our first hearing.', timestamp: '2024-01-15 09:30', isMediator: true },
      { id: 2, sender: 'John Smith', content: 'Thank you, Dr. Brown. I\'m available for the hearing as scheduled.', timestamp: '2024-01-15 10:15', isMediator: false },
      { id: 3, sender: 'Sarah Johnson', content: 'I confirm my availability as well. Looking forward to resolving this matter.', timestamp: '2024-01-15 11:00', isMediator: false }
    ],
    nextHearing: {
      date: '2024-01-20',
      time: '10:00 AM',
      type: 'Video Conference',
      agenda: 'Initial hearing and evidence review'
    }
  };

  const currentCase = caseData || mockCase;

  const getStatusColor = (status) => {
    switch (status) {
      case 'open': return 'bg-blue-100 text-blue-800';
      case 'in_mediation': return 'bg-yellow-100 text-yellow-800';
      case 'resolved': return 'bg-green-100 text-green-800';
      case 'closed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim()) {
      // Mock sending message
      console.log('Sending message:', newMessage);
      setNewMessage('');
    }
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Case Summary */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Case Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Case Information</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Case ID:</span>
                <span className="font-medium">{currentCase.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Created:</span>
                <span>{currentCase.createdAt}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Last Updated:</span>
                <span>{currentCase.updatedAt}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Status:</span>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(currentCase.status)}`}>
                  {currentCase.status.replace('_', ' ').toUpperCase()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Priority:</span>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(currentCase.priority)}`}>
                  {currentCase.priority.toUpperCase()}
                </span>
              </div>
            </div>
          </div>
          <div>
            <h4 className="font-medium text-gray-900 mb-2">Participants</h4>
            <div className="space-y-3">
              {currentCase.parties.map((party) => (
                <div key={party.id} className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                  <div>
                    <p className="font-medium text-sm">{party.name}</p>
                    <p className="text-xs text-gray-600">{party.role}</p>
                  </div>
                </div>
              ))}
              <div className="flex items-center space-x-3 pt-2 border-t">
                <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
                  <Users className="w-4 h-4 text-indigo-600" />
                </div>
                <div>
                  <p className="font-medium text-sm">{currentCase.mediator.name}</p>
                  <p className="text-xs text-gray-600">Mediator • Rating: {currentCase.mediator.rating}/5</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Next Hearing */}
      {currentCase.nextHearing && (
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Next Hearing</h3>
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <span className="flex items-center">
                  <Calendar className="w-4 h-4 mr-1" />
                  {currentCase.nextHearing.date}
                </span>
                <span className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  {currentCase.nextHearing.time}
                </span>
                <span className="flex items-center">
                  <Video className="w-4 h-4 mr-1" />
                  {currentCase.nextHearing.type}
                </span>
              </div>
              <p className="text-sm text-gray-700 mt-2">{currentCase.nextHearing.agenda}</p>
            </div>
            <button 
              onClick={() => onNavigate('video-call')}
              className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors flex items-center space-x-2"
            >
              <Video className="w-5 h-5" />
              <span>Join Hearing</span>
            </button>
          </div>
        </div>
      )}

      {/* Description */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Case Description</h3>
        <p className="text-gray-700 leading-relaxed">{currentCase.description}</p>
      </div>
    </div>
  );

  const renderTimeline = () => (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Case Timeline</h3>
      <div className="space-y-6">
        {currentCase.timeline.map((event, index) => (
          <div key={index} className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-indigo-600" />
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h4 className="font-medium text-gray-900">{event.event}</h4>
                <span className="text-sm text-gray-500">{event.date}</span>
              </div>
              <p className="text-gray-600 mt-1">{event.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderDocuments = () => (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Documents & Evidence</h3>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors flex items-center space-x-2">
          <Upload className="w-4 h-4" />
          <span>Upload Document</span>
        </button>
      </div>
      <div className="space-y-4">
        {currentCase.documents.map((doc) => (
          <div key={doc.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
            <div className="flex items-center space-x-3">
              <FileText className="w-8 h-8 text-gray-400" />
              <div>
                <p className="font-medium text-gray-900">{doc.name}</p>
                <p className="text-sm text-gray-600">
                  {doc.size} • Uploaded by {doc.uploadedBy} on {doc.uploadedAt}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
                <Eye className="w-4 h-4" />
              </button>
              <button className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg">
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderMessages = () => (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Case Messages</h3>
      <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
        {currentCase.messages.map((message) => (
          <div key={message.id} className={`flex ${message.sender === user?.name ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
              message.isMediator 
                ? 'bg-purple-100 text-purple-900' 
                : message.sender === user?.name 
                  ? 'bg-indigo-600 text-white' 
                  : 'bg-gray-100 text-gray-900'
            }`}>
              <p className="font-medium text-sm">{message.sender}</p>
              <p className="mt-1">{message.content}</p>
              <p className="text-xs mt-1 opacity-75">{message.timestamp}</p>
            </div>
          </div>
        ))}
      </div>
      <form onSubmit={handleSendMessage} className="flex space-x-4">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        />
        <button
          type="submit"
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Send
        </button>
      </form>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <button 
              onClick={() => onNavigate('user-dashboard')}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{currentCase.title}</h1>
              <p className="text-gray-600">Case ID: {currentCase.id}</p>
            </div>
          </div>
          
          {/* Quick Actions */}
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => onNavigate('video-call')}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors flex items-center space-x-2"
            >
              <Video className="w-4 h-4" />
              <span>Start Video Call</span>
            </button>
            <button 
              onClick={() => onNavigate('chat-room')}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Open Chat</span>
            </button>
            <button className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors flex items-center space-x-2">
              <Phone className="w-4 h-4" />
              <span>Schedule Call</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-6">
          <nav className="flex space-x-8">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'timeline', label: 'Timeline' },
              { id: 'documents', label: 'Documents' },
              { id: 'messages', label: 'Messages' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'timeline' && renderTimeline()}
        {activeTab === 'documents' && renderDocuments()}
        {activeTab === 'messages' && renderMessages()}
      </div>
    </div>
  );
};

export default CaseDetails;