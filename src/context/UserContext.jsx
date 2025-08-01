import React, { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const UserContext = createContext();

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    // Load user data from localStorage on app start
    const savedUser = localStorage.getItem('roomrevo_user');
    const savedProjects = localStorage.getItem('roomrevo_projects');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    
    if (savedProjects) {
      setProjects(JSON.parse(savedProjects));
    }
  }, []);

  const login = (userData) => {
    const userWithDefaults = {
      id: uuidv4(),
      name: userData.name || 'Guest User',
      email: userData.email || 'guest@roomrevo.com',
      subscription_plan: userData.subscription_plan || 'free',
      ...userData
    };
    setUser(userWithDefaults);
    localStorage.setItem('roomrevo_user', JSON.stringify(userWithDefaults));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('roomrevo_user');
  };

  const upgradeSubscription = (plan) => {
    if (user) {
      const updatedUser = { ...user, subscription_plan: plan };
      setUser(updatedUser);
      localStorage.setItem('roomrevo_user', JSON.stringify(updatedUser));
    }
  };

  const createProject = (projectData) => {
    const newProject = {
      id: uuidv4(),
      userId: user?.id,
      name: projectData.name,
      room_photos: projectData.room_photos || [],
      room_dimensions: projectData.room_dimensions || {},
      style_preferences: projectData.style_preferences || {},
      created_at: new Date().toISOString(),
      design_recommendations: [],
      furniture_packages: []
    };
    
    const updatedProjects = [...projects, newProject];
    setProjects(updatedProjects);
    localStorage.setItem('roomrevo_projects', JSON.stringify(updatedProjects));
    return newProject;
  };

  const updateProject = (projectId, updates) => {
    const updatedProjects = projects.map(project =>
      project.id === projectId ? { ...project, ...updates } : project
    );
    setProjects(updatedProjects);
    localStorage.setItem('roomrevo_projects', JSON.stringify(updatedProjects));
  };

  const getProjectById = (projectId) => {
    return projects.find(project => project.id === projectId);
  };

  const getUserProjects = () => {
    return projects.filter(project => project.userId === user?.id);
  };

  const value = {
    user,
    projects,
    login,
    logout,
    upgradeSubscription,
    createProject,
    updateProject,
    getProjectById,
    getUserProjects
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};