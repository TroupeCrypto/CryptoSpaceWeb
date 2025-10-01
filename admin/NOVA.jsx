import React, { useEffect, useState } from 'react';
import { sequelize, User, Employee, TradingCard, Asset, Task } from '../db';

const NOVA = () => {
    const [status, setStatus] = useState('Initializing NOVA...');
    const [dataCounts, setDataCounts] = useState({});

    useEffect(() => {
        const init = async () => {
            try {
                // Test database connection
                await sequelize.authenticate();
                
                // Count existing records (empty at start)
                const [userCount, employeeCount, cardCount, assetCount, taskCount] = await Promise.all([
                    User.count(),
                    Employee.count(),
                    TradingCard.count(),
                    Asset.count(),
                    Task.count()
                ]);

                setDataCounts({
                    users: userCount,
                    employees: employeeCount,
                    tradingCards: cardCount,
                    assets: assetCount,
                    tasks: taskCount
                });

                setStatus('NOVA is ready!');
            } catch (err) {
                console.error('Database error:', err);
                setStatus('Failed to initialize NOVA.');
            }
        };

        init();
    }, []);

    return (
        <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
            <h1>NOVA: The Triptonaut Admin</h1>
            <p>{status}</p>
            {status === 'NOVA is ready!' && (
                <div>
                    <h2>Database Overview</h2>
                    <ul>
                        <li>Users: {dataCounts.users}</li>
                        <li>Employees: {dataCounts.employees}</li>
                        <li>Trading Cards: {dataCounts.tradingCards}</li>
                        <li>Assets: {dataCounts.assets}</li>
                        <li>Tasks: {dataCounts.tasks}</li>
                    </ul>
                </div>
            )}
        </div>
    );
};

export default NOVA;
