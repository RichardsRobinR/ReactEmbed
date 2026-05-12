// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.tsx'

// createRoot(document.getElementById('root')!).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )

import React from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Routes, Route, Link} from 'react-router-dom';
import DashboardHome from './DashboardHome';
// Assuming you also renamed DashboardSettings.jsx to .tsx
import DashboardSettings from './DashboardSettings'; 

// eslint-disable-next-line react-refresh/only-export-components
const MiniSPA: React.FC = () => {
    return (
        <HashRouter>
            <div style={{ border: '2px solid #ddd', borderRadius: '8px', overflow: 'hidden' }}>
                <nav style={{ background: '#f3f2f1', padding: '10px 20px', borderBottom: '1px solid #ddd' }}>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', gap: '20px' }}>
                        <li><Link to="/" style={{ textDecoration: 'none', fontWeight: 'bold' }}>Overview</Link></li>
                        <li><Link to="/settings" style={{ textDecoration: 'none', fontWeight: 'bold' }}>Settings</Link></li>
                        <li style={{ marginLeft: 'auto' }}>
                            <a href="/Home/Privacy" style={{ color: 'red', textDecoration: 'none' }}>Exit to MVC Privacy Page</a>
                        </li>
                    </ul>
                </nav>

                <div style={{ padding: '20px', minHeight: '300px' }}>
                    <Routes>
                        <Route path="/" element={<DashboardHome />} />
                        <Route path="/settings" element={<DashboardSettings />} />
                    </Routes>
                </div>
            </div>
        </HashRouter>
    );
};

// Strongly type the HTMLElement
const container = document.getElementById('react-canvas-root') as HTMLElement | null;

if (container) {
    const root = createRoot(container);
    root.render(<MiniSPA />);
} else {
    console.error("Failed to find the root element 'react-canvas-root'.");
}