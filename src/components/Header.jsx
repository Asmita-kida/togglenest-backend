import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/CoreStyles.css';

const Header = () => (
    <div className="header">
        <div className="logo" style={{ color: 'var(--color-primary-blue)', fontSize: '1.4rem' }}>
            <span style={{marginRight: '5px'}}>&#x2386;</span> ToggleNest
        </div>
        
        <nav style={{display: 'flex', gap: '20px', alignItems: 'center'}}>
            <input 
                type="text" 
                placeholder="Search tasks, projects, people..." 
                style={{
                    padding: '8px 15px', 
                    borderRadius: '25px', 
                    border: '1px solid #ddd', 
                    width: '300px',
                    backgroundColor: 'var(--color-bg-soft)',
                    boxShadow: 'var(--shadow-inset-light)',
                    transition: 'box-shadow 0.2s'
                }}
            />

            <Link to="/project/new" className="btn-primary" style={{padding: '8px 15px', borderRadius: '25px', fontSize: '0.9rem', textDecoration: 'none'}}>
                + New Task
            </Link>

            <div style={{display: 'flex', gap: '15px', alignItems: 'center'}}>
                <span style={{color: 'var(--color-text-light)', fontSize: '1.1rem', cursor: 'pointer'}}>🔔</span> 
                <div 
                    style={{
                        width: '35px', 
                        height: '35px', 
                        borderRadius: '50%', 
                        backgroundColor: 'var(--color-secondary-green)',
                        cursor: 'pointer'
                    }}
                    title="User Profile"
                >
                    <span style={{color: 'white', fontWeight: 'bold', fontSize: '0.9rem', lineHeight: '35px', display: 'block', textAlign: 'center'}}>S</span>
                </div>
            </div>
        </nav>
    </div>
);

export default Header;