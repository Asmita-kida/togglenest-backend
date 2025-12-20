import React, { useState } from 'react';
import { FiUsers, FiPlus, FiChevronUp, FiChevronDown, FiMail, FiLayers, FiCode } from 'react-icons/fi';
import Sidebar from '../components/Sidebar'; 

// --- Color Constants ---
const DARK_NAVY = '#1E293B';
const BACKGROUND_IVORY = '#F9FAFB';
const ACCENT_TEAL = '#2DD4BF';
const PRIMARY_YELLOW = '#F59E0B';
const ACCENT_RED = '#EF4444';
const ACCENT_GREEN = '#10B981';

// --- MOCK TEAM DATA ---
const initialTeam = [
    {
        id: 'U001',
        name: 'Alex Chen',
        role: 'Senior Developer',
        email: 'alex.c@company.com',
        workload: 'High',
        activeProjects: 3,
        skills: ['React', 'Node.js', 'AWS'],
    },
    {
        id: 'U002',
        name: 'Sarah Lee',
        role: 'Marketing Lead',
        email: 'sarah.l@company.com',
        workload: 'Medium',
        activeProjects: 2,
        skills: ['Content Strategy', 'SEO', 'PPC'],
    },
    {
        id: 'U003',
        name: 'Ravi Sharma',
        role: 'UI/UX Designer',
        email: 'ravi.s@company.com',
        workload: 'Low',
        activeProjects: 1,
        skills: ['Figma', 'Sketch', 'User Testing'],
    },
    {
        id: 'U004',
        name: 'David Kim',
        role: 'Product Manager',
        email: 'david.k@company.com',
        workload: 'Medium',
        activeProjects: 4,
        skills: ['Agile', 'Jira', 'Roadmapping'],
    },
];

// Helper function for workload badge styling
const getWorkloadStyle = (workload) => {
    switch (workload) {
        case 'High': return { backgroundColor: ACCENT_RED, color: 'white' };
        case 'Medium': return { backgroundColor: PRIMARY_YELLOW, color: DARK_NAVY };
        case 'Low': return { backgroundColor: ACCENT_GREEN, color: 'white' };
        default: return { backgroundColor: '#E5E7EB', color: DARK_NAVY };
    }
};

const TeamPage = () => {
    const [team, setTeam] = useState(initialTeam);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'ascending' });

    // --- Filtering Logic ---
    const filteredTeam = team.filter(member => 
        member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.role.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // --- Sorting Logic ---
    const sortedTeam = [...filteredTeam].sort((a, b) => {
        const key = sortConfig.key;
        
        // Handle numeric sorting for activeProjects
        const valA = (typeof a[key] === 'number') ? a[key] : String(a[key]).toLowerCase();
        const valB = (typeof b[key] === 'number') ? b[key] : String(b[key]).toLowerCase();

        if (valA < valB) {
            return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (valA > valB) {
            return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
    });

    const requestSort = (key) => {
        let direction = 'ascending';
        if (sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };
    
    const getSortIcon = (key) => {
        if (sortConfig.key !== key) return null;
        return sortConfig.direction === 'ascending' ? <FiChevronUp size={12} /> : <FiChevronDown size={12} />;
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: BACKGROUND_IVORY }}>
            <Sidebar active="Team" /> 

            {/* Main Content Area */}
            <div style={{ flexGrow: 1, padding: '30px 50px' }}>
                
                {/* Header */}
                <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                    <h1 style={{ fontSize: '2rem', fontWeight: 800, color: DARK_NAVY }}>
                        <FiUsers size={28} style={{ marginRight: '15px', verticalAlign: 'middle', color: ACCENT_TEAL }} />
                        Team Members ({sortedTeam.length})
                    </h1>
                    <button style={{ padding: '10px 20px', backgroundColor: ACCENT_TEAL, color: 'white', fontWeight: 600, border: 'none', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                        <FiPlus size={20} style={{ marginRight: '5px' }} /> Add Member
                    </button>
                </header>

                {/* Filters & Search */}
                <div style={{ marginBottom: '25px', display: 'flex', gap: '20px' }}>
                    <input
                        type="text"
                        placeholder="Search by name or role..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{ padding: '10px 15px', border: '1px solid #D1D5DB', borderRadius: '8px', width: '400px' }}
                    />
                </div>

                {/* Team Table */}
                <div style={{ backgroundColor: 'white', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)', overflow: 'hidden' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ backgroundColor: '#F3F4F6', borderBottom: '2px solid #E5E7EB', color: DARK_NAVY }}>
                                {['Name', 'Role', 'Email', 'Active Projects', 'Workload', 'Skills'].map(header => (
                                    <th 
                                        key={header}
                                        onClick={() => requestSort(header.toLowerCase().replace(' ', ''))}
                                        style={{ padding: '15px', textAlign: 'left', cursor: 'pointer', fontWeight: 700, whiteSpace: 'nowrap' }}
                                    >
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                                            {header}
                                            {getSortIcon(header.toLowerCase().replace(' ', ''))}
                                        </div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {sortedTeam.map((member, index) => (
                                <tr key={member.id} style={{ borderBottom: index < sortedTeam.length - 1 ? '1px solid #F3F4F6' : 'none' }}>
                                    
                                    {/* Name */}
                                    <td style={{ padding: '15px', fontWeight: 600, color: DARK_NAVY }}>{member.name}</td>
                                    
                                    {/* Role */}
                                    <td style={{ padding: '15px', color: '#6B7280' }}>{member.role}</td>
                                    
                                    {/* Email */}
                                    <td style={{ padding: '15px' }}>
                                        <a href={`mailto:${member.email}`} style={{ color: ACCENT_TEAL, textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
                                            <FiMail size={14} style={{ marginRight: '5px' }} /> {member.email}
                                        </a>
                                    </td>
                                    
                                    {/* Active Projects */}
                                    <td style={{ padding: '15px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', color: DARK_NAVY }}>
                                            <FiLayers size={14} style={{ marginRight: '5px' }} />
                                            {member.activeProjects}
                                        </div>
                                    </td>
                                    
                                    {/* Workload */}
                                    <td style={{ padding: '15px' }}>
                                        <span style={{ 
                                            ...getWorkloadStyle(member.workload), 
                                            padding: '4px 10px', 
                                            borderRadius: '5px', 
                                            fontSize: '0.8rem',
                                            fontWeight: 600
                                        }}>
                                            {member.workload}
                                        </span>
                                    </td>
                                    
                                    {/* Skills (Render as comma-separated list) */}
                                    <td style={{ padding: '15px', fontSize: '0.85rem', color: '#6B7280' }}>
                                        <div style={{ display: 'flex', alignItems: 'center' }}>
                                            <FiCode size={14} style={{ marginRight: '5px' }} />
                                            {member.skills.join(', ')}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

            </div>
        </div>
    );
};

export default TeamPage;