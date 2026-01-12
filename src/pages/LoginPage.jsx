import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiMail, FiLock, FiChevronRight, FiAlertCircle, FiCheckCircle } from 'react-icons/fi';
import { PRIMARY_YELLOW, ACCENT_TEAL, ACCENT_GREEN, DARK_NAVY } from '../color-constants';

const LoginPage = () => {
    const navigate = useNavigate();

    const [email, setEmail] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [error, setError] = React.useState('');

    // const handleSubmit = (e) => {
    //     e.preventDefault();
    //     setError('');

    //     if (!email || !password) {
    //         setError('Please enter both email and password.');
    //         return;
    //     }

    //     // --- AUTHENTICATION LOGIC (MOCK) ---
    //     // 1. API call to server (e.g., axios.post('/api/login', { email, password }))
    //     // 2. On SUCCESS: Save token/session data and then navigate.

    //     console.log('Attempting login with:', { email, password });

    //     // MOCK SUCCESS: Redirect to dashboard
    //     navigate('/dashboard'); 

    // };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (!email || !password) {
            setError('Please enter both email and password.');
            return;
        }

        try {
            const res = await fetch("http://localhost:5000/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password })
            });

            const data = await res.json();

            if (!res.ok) throw new Error(data.message);

            localStorage.setItem("token", data.token);
            localStorage.setItem("userId", data.user.id); 
            localStorage.setItem("userName", data.user.name);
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
                backgroundColor: DARK_NAVY,
                padding: '40px 60px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'flex-start',
                color: 'white'
            }}>
                <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: PRIMARY_YELLOW, marginBottom: '20px' }}>
                    ToggleNest
                </h1>
                <h2 style={{ fontSize: '1.8rem', fontWeight: 600, color: 'white', lineHeight: 1.3 }}>
                    The **modern workspace** <span style={{ color: ACCENT_TEAL }}>built for success</span>.
                </h2>
                <p style={{ marginTop: '20px', color: '#A0A0A0', maxWidth: '450px' }}>
                    Login to access your projects, tasks, and team collaboration boards.
                </p>
                <div style={{ marginTop: '30px', color: ACCENT_GREEN, display: 'flex', alignItems: 'center' }}>
                    <FiCheckCircle size={20} style={{ marginRight: '10px' }} />
                    <span>Securely powered by ToggleNest.</span>
                </div>
            </div>

            {/* --- Right Panel: Login Form --- */}
            <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <div style={{ width: '100%', maxWidth: '400px', padding: '40px', backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 10px 15px rgba(0, 0, 0, 0.05)', border: '1px solid #E5E7EB' }}>

                    <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '10px', color: DARK_NAVY }}>Welcome Back</h2>
                    <p style={{ marginBottom: '30px', color: '#6B7280' }}>
                        Enter your credentials to continue.
                    </p>

                    <form onSubmit={handleSubmit}>
                        {error && (
                            <div style={{ backgroundColor: '#FEE2E2', color: '#B91C1C', padding: '10px', borderRadius: '6px', marginBottom: '15px', display: 'flex', alignItems: 'center', fontSize: '0.9rem' }}>
                                <FiAlertCircle size={18} style={{ marginRight: '8px' }} />
                                {error}
                            </div>
                        )}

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

                        <div style={{ marginBottom: '30px' }}>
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

                        <button
                            type="submit"
                            style={{
                                width: '100%',
                                padding: '12px',
                                backgroundColor: PRIMARY_YELLOW,
                                color: DARK_NAVY,
                                fontWeight: 700,
                                border: 'none',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                fontSize: '1.05rem',
                                transition: 'background-color 0.3s'
                            }}
                        >
                            Log In <FiChevronRight size={18} style={{ marginLeft: '5px', verticalAlign: 'middle' }} />
                        </button>
                    </form>

                    <div style={{ marginTop: '30px', textAlign: 'center' }}>
                        <p style={{ color: '#6B7280' }}>
                            Don't have an account? {' '}
                            <Link to="/signup" style={{ color: ACCENT_TEAL, textDecoration: 'none', fontWeight: 600 }}>
                                Sign Up
                            </Link>
                        </p>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default LoginPage;