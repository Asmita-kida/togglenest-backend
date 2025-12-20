import React from 'react';
import { Link } from 'react-router-dom'; 
import '../styles/CoreStyles.css';
// Adding FiGrid to accommodate the 4th feature
import { FiRefreshCw, FiColumns, FiLock, FiChevronRight, FiCheckCircle, FiGrid } from 'react-icons/fi';

// --- Multi-Color Palette Definitions ---
const PRIMARY_YELLOW = '#FFC300'; // Deep Yellow/Gold (Brand/Primary)
const ACCENT_RED = '#D00000';    // Deep Red (Danger/Urgency)
const ACCENT_TEAL = '#008080';   // Deep Teal (Secondary/Neutral Accent)
const ACCENT_GREEN = '#4CAF50';  // New Accent Green (For Highlights)
const BACKGROUND_IVORY = '#FAFAF0'; // Ivory/Off-White (Neutral Background)

// Helper function to map feature color names to defined hex codes
const getColorCode = (colorName) => {
    switch(colorName) {
        case 'primary-yellow': return PRIMARY_YELLOW;
        case 'accent-red': return ACCENT_RED;
        case 'accent-teal': return ACCENT_TEAL;
        case 'accent-green': return ACCENT_GREEN;
        default: return PRIMARY_YELLOW;
    }
}

// --- Sub-Components ---

const FeatureItem = ({ Icon, title, description, colorName }) => (
    <div className="feature-item card-container" style={{ padding: '30px' }}>
        <div style={{ 
            width: '48px', 
            height: '48px', 
            borderRadius: '8px', 
            backgroundColor: getColorCode(colorName), 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            marginBottom: '18px'
        }}>
            <Icon size={22} style={{color: 'white'}} />
        </div>
        <h3 style={{ marginBottom: '8px', fontWeight: 700, fontSize: '1.1rem', color: 'var(--color-text-dark)' }}>{title}</h3>
        <p style={{ color: 'var(--color-text-light)', fontSize: '0.9rem' }}>{description}</p>
    </div>
);


const LandingPage = () => {
    return (
        <div className="landing-page-wrapper">

            {/* --- 1. Fixed Navigation Bar (Deep Yellow) --- */}
            <header className="landing-nav" style={{ borderBottom: '1px solid var(--color-border-subtle)' }}>
                <h1 className="logo" style={{ fontSize: '1.5rem', color: PRIMARY_YELLOW }}>ToggleNest</h1>
                <nav style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
                    
                    {/* Log In link uses Deep Teal color */}
                    <Link 
                        to="/login" 
                        style={{ 
                            color: ACCENT_GREEN,
                            textDecoration: 'none', 
                            fontWeight: 600,
                            marginLeft: '10px' 
                        }}
                    >
                        Log In
                    </Link>
                    <Link to="/signup" className="btn-primary" style={{ textDecoration: 'none', padding: '10px 25px', borderRadius: '6px', fontSize: '0.95rem', backgroundColor: PRIMARY_YELLOW, border: `1px solid ${PRIMARY_YELLOW}`, color: 'var(--color-text-dark)' }}>
                        Start Free Trial
                    </Link>
                </nav>
            </header>

            {/* --- 2. Hero Section (Multi-Color Gradient Background & Green Accent Text) --- */}
            <section className="hero-section" style={{ 
                // Light Multi-color Background Gradient
                background: `linear-gradient(135deg, #FFFCF2 0%, #E6F7FF 50%, #E8F5E9 100%)`, 
                padding: '120px 50px',
            }}>
                <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: '1.2fr 1fr', 
                    alignItems: 'center', 
                    maxWidth: '1200px', 
                    margin: '0 auto',
                    width: '100%'
                }}>
                    {/* Hero Text */}
                    <div>
                        {/* Highlight uses NEW ACCENT GREEN */}
                        <div style={{display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px', color: ACCENT_GREEN, fontWeight: 600}}>
                            <FiCheckCircle size={18} style={{color: ACCENT_GREEN}} />
                            <span>PROJECT MANAGEMENT SIMPLIFIED</span>
                        </div>
                        <h2 style={{ fontSize: '3.8rem', fontWeight: 800, margin: '15px 0', color: 'var(--color-text-dark)', lineHeight: 1.1 }}>
                            The <span style={{ 
                                color: 'transparent',
                                // New Gradient: Deep Teal -> Deep Yellow
                                background: `linear-gradient(45deg, ${ACCENT_TEAL} 0%, ${PRIMARY_YELLOW} 100%)`, 
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent'
                            }}>modern workspace</span> built for team success.
                        </h2>
                        
                        
                        <div style={{display: 'flex', alignItems: 'center', gap: '20px'}}>
                            <Link to="/signup" className="btn-primary" style={{ textDecoration: 'none', padding: '15px 40px', borderRadius: '8px', fontSize: '1.1rem', backgroundColor: PRIMARY_YELLOW, border: `1px solid ${PRIMARY_YELLOW}`, color: 'var(--color-text-dark)' }}>
                                Start Collaborating <FiChevronRight size={18} style={{marginLeft: '5px'}}/>
                            </Link>
                            <Link to="/learn" style={{ color: 'var(--color-text-dark)', textDecoration: 'none', fontWeight: 600 }}>
                                View Pricing 
                            </Link>
                        </div>
                    </div>
                    
                    {/* Hero Mockup (Multi-Color Kanban Visual) */}
                    <div style={{ display: 'flex', justifyContent: 'center' }}>
                        <div style={{ 
                            width: '100%', 
                            maxWidth: '550px', 
                            height: '380px', 
                            borderRadius: '12px', 
                            border: '1px solid var(--color-border-subtle)', 
                            boxShadow: '0 25px 50px rgba(0, 0, 0, 0.15)', 
                            overflow: 'hidden',
                            backgroundColor: '#FFFFFF', 
                            padding: '30px'
                        }}>
                            {/* Abstract Kanban with color-coded cards */}
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', height: '100%' }}>
                                
                                {/* Column 1: To Do (Neutral) */}
                                <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '15px', border: '1px solid #E0E0E0' }}>
                                    <h4 style={{ margin: '0 0 15px 0', fontSize: '1rem', fontWeight: 600, color: '#333' }}>To Do (3)</h4>
                                    <div style={{ backgroundColor: '#F0F0F0', height: '60px', borderRadius: '4px', marginBottom: '10px', borderLeft: '3px solid #AAAAAA' }}></div>
                                    <div style={{ backgroundColor: '#F0F0F0', height: '40px', borderRadius: '4px', marginBottom: '10px', borderLeft: '3px solid #AAAAAA' }}></div>
                                </div>
                                
                                {/* Column 2: In Progress (Yellow/Teal Accents) */}
                                <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '15px', border: '1px solid #E0E0E0' }}>
                                    <h4 style={{ margin: '0 0 15px 0', fontSize: '1rem', fontWeight: 600, color: '#333' }}>In Progress (2)</h4>
                                    {/* Task 1: Primary Yellow (Active) */}
                                    <div style={{ backgroundColor: '#FFFBE5', height: '100px', borderRadius: '4px', borderLeft: `4px solid ${PRIMARY_YELLOW}`, marginBottom: '10px' }}></div>
                                    {/* Task 2: Teal (Review) */}
                                    <div style={{ backgroundColor: '#E0FFFF', height: '70px', borderRadius: '4px', borderLeft: `4px solid ${ACCENT_TEAL}` }}></div>
                                </div>
                                
                                {/* Column 3: Done/Blocked (Red Accent) */}
                                <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '15px', border: '1px solid #E0E0E0' }}>
                                    <h4 style={{ margin: '0 0 15px 0', fontSize: '1rem', fontWeight: 600, color: '#333' }}>Blocked (1)</h4>
                                    {/* Task 3: Deep Red (Urgent/Blocked) */}
                                    <div style={{ backgroundColor: '#FFEEED', height: '80px', borderRadius: '4px', borderLeft: `4px solid ${ACCENT_RED}` }}></div>
                                    <h4 style={{ margin: '15px 0 15px 0', fontSize: '1rem', fontWeight: 600, color: '#333' }}>Done (5)</h4>
                                    <div style={{ backgroundColor: '#EFEFEF', height: '40px', borderRadius: '4px' }}></div>
                                </div>
                            </div>
                            
                        </div>
                    </div>
                </div>
            </section>
            
            {/* --- 3. Feature Grid Section (4 Features - Multi-Color Icons) --- */}
            <section id="features" className="feature-grid" style={{ backgroundColor: BACKGROUND_IVORY, padding: '100px 50px' }}>
                <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '80px', fontWeight: 800 }}>
                    Simple tools for <span style={{ color: PRIMARY_YELLOW }}>powerful results</span>.
                </h2>
                
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '40px', maxWidth: '1000px', margin: '0 auto' }}>
                    <FeatureItem 
                        Icon={FiRefreshCw} 
                        title="Instant Updates" 
                        description="See changes immediately across all devices, so everyone is always working from the latest information."
                        colorName="primary-yellow" 
                    />
                    <FeatureItem 
                        Icon={FiColumns} 
                        title="Flexible Task Boards" 
                        description="Easily move tasks with drag-and-drop. Customize your workflow to fit exactly how your team operates."
                        colorName="accent-teal" 
                    />
                    <FeatureItem 
                        Icon={FiLock} 
                        title="Secure Access" 
                        description="Protect your project data with industry-leading security. Access is safe, simple, and reliable."
                        colorName="accent-red" 
                    />
                    <FeatureItem 
                        Icon={FiGrid} 
                        title="Custom Dashboards" 
                        description="Get a clear overview of your team's progress with customizable widgets and real-time reports."
                        colorName="accent-green" 
                    />
                </div>
            </section>
            
            {/* --- 5. Professional Footer --- */}
            <footer className="footer-section">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', margin: '0 auto' }}>
                    <div>
                        <h4 className="logo" style={{ color: 'white', fontSize: '1.2rem', marginBottom: '10px' }}>ToggleNest</h4>
                        <p style={{ color: '#A0A0A0' }}>© 2025 ToggleNest, Inc. All rights reserved.</p>
                    </div>
                    
                    <div style={{ display: 'flex', gap: '200px' , fontSize: '17px' , marginRight: "350px"}}>
                        <div>
                            <h5 style={{ marginBottom: '10px', fontWeight: 600 }}>Product</h5>
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                <li><a href="#" className="footer-link">Features</a></li>
                                <li><a href="#" className="footer-link">Pricing</a></li>
                                <li><a href="#" className="footer-link">Roadmap</a></li>
                            </ul>
                        </div>
                        <div>
                            <h5 style={{ marginBottom: '10px', fontWeight: 600 }}>Company</h5>
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                <li><a href="#" className="footer-link">About Us</a></li>
                                <li><a href="#" className="footer-link">Support</a></li>
                                <li><a href="#" className="footer-link">Legal</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;