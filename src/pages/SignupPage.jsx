import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiUser, FiMail, FiLock, FiChevronRight, FiAlertCircle } from 'react-icons/fi';
import { PRIMARY_YELLOW, ACCENT_TEAL, DARK_NAVY } from '../color-constants';

const SignupPage = () => {
    const navigate = useNavigate();
    
    const [name, setName] = React.useState('');
    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [confirmPassword, setConfirmPassword] = React.useState('');
    const [error, setError] = React.useState('');

    // const handleSubmit = (e) => {
    //     e.preventDefault();
    //     setError('');
        
    //     if (!name || !email || !password || !confirmPassword) {
    //         setError('All fields are required.');
    //         return;
    //     }
    //     if (password !== confirmPassword) {
    //         setError('Passwords do not match.');
    //         return;
    //     }
        
    //     // --- SIGNUP LOGIC (MOCK) ---
    //     // 1. API call to register user
    //     // 2. On SUCCESS: Log the user in (setting a token/session) and then navigate.
        
    //     console.log('Attempting signup with:', { name, email });

    //     // MOCK SUCCESS: Redirect to dashboard
    //     navigate('/dashboard'); 
        
    // };
    const handleSubmit = async (e) => {
  e.preventDefault();
  setError('');

  if (password !== confirmPassword) {
    setError("Passwords do not match");
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password })
    });

    const data = await res.json();

    if (!res.ok) throw new Error(data.message);

    localStorage.setItem("token", data.token);
    navigate("/dashboard");

  } catch (err) {
    setError(err.message);
  }
};

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#F9FAFB' }}>
            
            {/* --- Left Panel: Marketing/Visual --- */}
            <div style={{ 
                flex: 1, 
                backgroundColor: PRIMARY_YELLOW, 
                padding: '40px 60px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'flex-start',
                color: DARK_NAVY
            }}>
                <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: DARK_NAVY, marginBottom: '20px' }}>
                    ToggleNest
                </h1>
                <h2 style={{ fontSize: '1.8rem', fontWeight: 600, color: DARK_NAVY, lineHeight: 1.3 }}>
                    Join **thousands of teams** simplifying their work.
                </h2>
                <p style={{ marginTop: '20px', color: DARK_NAVY, opacity: 0.8, maxWidth: '450px' }}>
                    Start your 14-day free trial. No credit card required.
                </p>
                <div style={{ marginTop: '30px', color: DARK_NAVY, opacity: 0.8, display: 'flex', alignItems: 'center' }}>
                    <FiLock size={20} style={{ marginRight: '10px' }} />
                    <span>Your data is protected and private.</span>
                </div>
            </div>

            {/* --- Right Panel: Signup Form --- */}
            <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <div style={{ width: '100%', maxWidth: '400px', padding: '40px', backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 10px 15px rgba(0, 0, 0, 0.05)', border: '1px solid #E5E7EB' }}>
                    
                    <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '10px', color: DARK_NAVY }}>Create Account</h2>
                    <p style={{ marginBottom: '30px', color: '#6B7280' }}>
                        Get started with your free trial today.
                    </p>

                    <form onSubmit={handleSubmit}>
                        {error && (
                            <div style={{ backgroundColor: '#FEE2E2', color: '#B91C1C', padding: '10px', borderRadius: '6px', marginBottom: '15px', display: 'flex', alignItems: 'center', fontSize: '0.9rem' }}>
                                <FiAlertCircle size={18} style={{ marginRight: '8px' }} />
                                {error}
                            </div>
                        )}
                        
                        <div style={{ marginBottom: '20px' }}>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500, color: DARK_NAVY }}>Full Name</label>
                            <div style={{ position: 'relative' }}>
                                <FiUser size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: '#9CA3AF' }} />
                                <input
                                    type="text"
                                    placeholder="Jane Doe"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                    style={{ width: '100%', padding: '10px 10px 10px 40px', border: '1px solid #D1D5DB', borderRadius: '6px', fontSize: '1rem' }}
                                />
                            </div>
                        </div>

                        <div style={{ marginBottom: '20px' }}>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500, color: DARK_NAVY }}>Email</label>
                            <div style={{ position: 'relative' }}>
                                <FiMail size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: '#9CA3AF' }} />
                                <input
                                    type="email"
                                    placeholder="you@company.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    style={{ width: '100%', padding: '10px 10px 10px 40px', border: '1px solid #D1D5DB', borderRadius: '6px', fontSize: '1rem' }}
                                />
                            </div>
                        </div>

                        <div style={{ marginBottom: '20px' }}>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500, color: DARK_NAVY }}>Password</label>
                            <div style={{ position: 'relative' }}>
                                <FiLock size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: '#9CA3AF' }} />
                                <input
                                    type="password"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    style={{ width: '100%', padding: '10px 10px 10px 40px', border: '1px solid #D1D5DB', borderRadius: '6px', fontSize: '1rem' }}
                                />
                            </div>
                        </div>

                        <div style={{ marginBottom: '30px' }}>
                            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 500, color: DARK_NAVY }}>Confirm Password</label>
                            <div style={{ position: 'relative' }}>
                                <FiLock size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: '#9CA3AF' }} />
                                <input
                                    type="password"
                                    placeholder="••••••••"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    required
                                    style={{ width: '100%', padding: '10px 10px 10px 40px', border: '1px solid #D1D5DB', borderRadius: '6px', fontSize: '1rem' }}
                                />
                            </div>
                        </div>

                        <button 
                            type="submit" 
                            style={{ 
                                width: '100%', 
                                padding: '12px', 
                                backgroundColor: ACCENT_TEAL, 
                                color: 'white', 
                                fontWeight: 700, 
                                border: 'none', 
                                borderRadius: '6px', 
                                cursor: 'pointer',
                                fontSize: '1.05rem',
                                transition: 'background-color 0.3s'
                            }}
                        >
                            Sign Up <FiChevronRight size={18} style={{marginLeft: '5px', verticalAlign: 'middle'}}/>
                        </button>
                    </form>
                    
                    <div style={{ marginTop: '30px', textAlign: 'center' }}>
                        <p style={{ color: '#6B7280' }}>
                            Already have an account? {' '}
                            <Link to="/login" style={{ color: PRIMARY_YELLOW, textDecoration: 'none', fontWeight: 600 }}>
                                Log In
                            </Link>
                        </p>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default SignupPage;