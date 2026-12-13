import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import TodoList from './TodoList';
import ChatBox from './ChatBox';
import axios from 'axios';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('todos');

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <h1 style={styles.logo}>Replyra</h1>
          <div style={styles.userInfo}>
            <span style={styles.welcomeText}>Welcome, {user?.name}!</span>
            <button onClick={handleLogout} style={styles.logoutButton}>
              Logout
            </button>
          </div>
        </div>
      </header>

      <nav style={styles.nav}>
        <button
          onClick={() => setActiveTab('todos')}
          style={{
            ...styles.navButton,
            backgroundColor: activeTab === 'todos' ? '#007bff' : 'transparent',
            color: activeTab === 'todos' ? 'white' : '#333'
          }}
        >
          📝 My Todos
        </button>
        <button
          onClick={() => setActiveTab('chat')}
          style={{
            ...styles.navButton,
            backgroundColor: activeTab === 'chat' ? '#007bff' : 'transparent',
            color: activeTab === 'chat' ? 'white' : '#333'
          }}
        >
          💬 AI Chat
        </button>
      </nav>

      <main style={styles.main}>
        {activeTab === 'todos' && <TodoList />}
        {activeTab === 'chat' && <ChatBox />}
      </main>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f8f9fa'
  },
  header: {
    backgroundColor: 'white',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    padding: '0 20px'
  },
  headerContent: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '15px 0'
  },
  logo: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#007bff',
    margin: 0
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px'
  },
  welcomeText: {
    color: '#333',
    fontSize: '16px'
  },
  logoutButton: {
    padding: '8px 16px',
    backgroundColor: '#dc3545',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px'
  },
  nav: {
    backgroundColor: 'white',
    borderBottom: '1px solid #dee2e6',
    padding: '0 20px'
  },
  navButton: {
    padding: '12px 24px',
    border: 'none',
    backgroundColor: 'transparent',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '500',
    borderBottom: '3px solid transparent',
    transition: 'all 0.2s'
  },
  main: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px'
  }
};

export default Dashboard;
