import React from 'react';
import { Link } from 'react-router-dom';

const DashboardSettings: React.FC = () => {
    return (
        <div>
            <h2>⚙️ Widget Settings</h2>
            <p>Configure your low-code components here.</p>
            <Link to="/" style={{ color: '#0078d4' }}>
                &larr; Back to Overview
            </Link>
        </div>
    );
};

export default DashboardSettings;