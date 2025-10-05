import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import UserDashboard from './pages/UserDashboard';
import MediatorDashboard from './pages/MediatorDashboard';
import AdminDashboard from './pages/AdminDashboard';
import CaseDetails from './pages/CaseDetails';
import CreateDispute from './pages/CreateDispute';
import VideoCall from './pages/VideoCall';
import ChatRoom from './pages/ChatRoom';
import Profile from './pages/Profile';
import { AuthProvider, useAuth } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

function AppContent() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [selectedCase, setSelectedCase] = useState(null);
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    setCurrentPage('landing');
  };

  const handleCaseSelect = (caseData) => {
    setSelectedCase(caseData);
    setCurrentPage('case-details');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={setCurrentPage} />;
      case 'login':
        return <LoginPage onNavigate={setCurrentPage} />;
      case 'register':
        return <RegisterPage onNavigate={setCurrentPage} />;
      case 'user-dashboard':
        return <UserDashboard onNavigate={setCurrentPage} onCaseSelect={handleCaseSelect} />;
      case 'mediator-dashboard':
        return <MediatorDashboard onNavigate={setCurrentPage} onCaseSelect={handleCaseSelect} />;
      case 'admin-dashboard':
        return <AdminDashboard onNavigate={setCurrentPage} />;
      case 'case-details':
        return <CaseDetails caseData={selectedCase} onNavigate={setCurrentPage} />;
      case 'create-dispute':
        return <CreateDispute onNavigate={setCurrentPage} />;
      case 'video-call':
        return <VideoCall caseData={selectedCase} onNavigate={setCurrentPage} />;
      case 'chat-room':
        return <ChatRoom caseData={selectedCase} onNavigate={setCurrentPage} />;
      case 'profile':
        return <Profile onNavigate={setCurrentPage} />;
      default:
        return <LandingPage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="App">
      <Navbar onNavigate={setCurrentPage} onLogout={handleLogout} />
      {renderPage()}
      <Footer />
    </div>
  );
}

export default App;