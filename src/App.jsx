import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import LandingPage from './pages/LandingPage'; 
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import Dashboard from './pages/DashboardPage';      
import KanbanBoard from './pages/KanbanBoard';   
import ProjectsPage from './pages/ProjectsPage';    
import TeamPage from './pages/TeamPage';            
import SettingsPage from './pages/SettingsPage';    


// --- Example Authentication State ---
// This variable controls access to protected routes.
// Set to 'true' for continued development and testing.
const isAuthenticated = true; 

// --- PrivateRoute Component ---
// This component wraps protected pages, redirecting unauthenticated users to /login.
const PrivateRoute = ({ element: Element }) => {
    return isAuthenticated ? Element : <Navigate to="/login" replace />;
};

const App = () => {
    return (
        <Router>
            <Routes>
                
                {/* 1. Public Routes (No login required) */}
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />

                {/* 2. Protected Routes (Requires login via PrivateRoute) */}
                
                {/* Main Dashboard */}
                <Route path="/dashboard" element={<PrivateRoute element={<Dashboard />} />} />
                
                {/* Sidebar Navigation Pages */}
                <Route path="/projects" element={<PrivateRoute element={<ProjectsPage />} />} /> 
                <Route path="/team" element={<PrivateRoute element={<TeamPage />} />} />
                <Route path="/settings" element={<PrivateRoute element={<SettingsPage />} />} />
                
                {/* Dynamic Route for Kanban Board (Handles paths like /projects/99/kanban) */}
                <Route path="/kanban/:projectId" element={<PrivateRoute element={<KanbanBoard />} />} />
                
                {/* 3. Fallback Route: Redirects all unknown paths to the Landing Page */}
                <Route path="*" element={<Navigate to="/" replace />} />
                
            </Routes>
        </Router>
    );
};

export default App;