import React, { useEffect, useState } from 'react';

// 1. Define the exact shape of the JSONPlaceholder data
interface TodoItem {
    userId: number;
    id: number;
    title: string;
    completed: boolean;
}

const DashboardHome: React.FC = () => {
    const [todo, setTodo] = useState<TodoItem | null>(null);
    const [error, setError] = useState<string>('');

    useEffect(() => {
        const fetchTodo = async () => {
            try {
                // 2. We do NOT call jsonplaceholder here. We call our ASP.NET BFF.
                // The browser automatically attaches the secure Auth cookie.
                const response = await fetch('/api/todo/first');
                
                if (!response.ok) {
                    throw new Error('Downstream API failed');
                }

                const data: TodoItem = await response.json();
                setTodo(data);
            } catch (err) {
                setError('Failed to fetch from BFF proxy.');
                console.error(err);
            }
        };

        fetchTodo();
    }, []);

    return (
        <div>
            <h2>📝 External API Task</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            
            {todo ? (
                <div style={{ 
                    background: todo.completed ? '#dff6dd' : '#fde7e9', 
                    padding: '20px', 
                    borderRadius: '8px',
                    border: '1px solid #ccc'
                }}>
                    <h3 style={{ margin: '0 0 10px 0' }}>{todo.title}</h3>
                    <p><strong>Task ID:</strong> {todo.id}</p>
                    <p><strong>Assigned User ID:</strong> {todo.userId}</p>
                    <p>
                        <strong>Status: </strong> 
                        {todo.completed ? '✅ Completed' : '❌ Pending'}
                    </p>
                </div>
            ) : (
                <p>Loading secure data via ASP.NET Proxy...</p>
            )}

            <h2>📝 External API Task</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            
            {todo ? (
                <div style={{ 
                    background: todo.completed ? '#dff6dd' : '#fde7e9', 
                    padding: '20px', 
                    borderRadius: '8px',
                    border: '1px solid #ccc'
                }}>
                    <h3 style={{ margin: '0 0 10px 0' }}>{todo.title}</h3>
                    <p><strong>Task ID:</strong> {todo.id}</p>
                    <p><strong>Assigned User ID:</strong> {todo.userId}</p>
                    <p>
                        <strong>Status: </strong> 
                        {todo.completed ? '✅ Completed' : '❌ Pending'}
                    </p>
                </div>
            ) : (
                <p>Loading secure data via ASP.NET Proxy...</p>
            )}

            <h2>📝 External API Task</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            
            {todo ? (
                <div style={{ 
                    background: todo.completed ? '#dff6dd' : '#fde7e9', 
                    padding: '20px', 
                    borderRadius: '8px',
                    border: '1px solid #ccc'
                }}>
                    <h3 style={{ margin: '0 0 10px 0' }}>{todo.title}</h3>
                    <p><strong>Task ID:</strong> {todo.id}</p>
                    <p><strong>Assigned User ID:</strong> {todo.userId}</p>
                    <p>
                        <strong>Status: </strong> 
                        {todo.completed ? '✅ Completed' : '❌ Pending'}
                    </p>
                </div>
            ) : (
                <p>Loading secure data via ASP.NET Proxy...</p>
            )}


            <h2>📝 External API Task</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            
            {todo ? (
                <div style={{ 
                    background: todo.completed ? '#dff6dd' : '#fde7e9', 
                    padding: '20px', 
                    borderRadius: '8px',
                    border: '1px solid #ccc'
                }}>
                    <h3 style={{ margin: '0 0 10px 0' }}>{todo.title}</h3>
                    <p><strong>Task ID:</strong> {todo.id}</p>
                    <p><strong>Assigned User ID:</strong> {todo.userId}</p>
                    <p>
                        <strong>Status: </strong> 
                        {todo.completed ? '✅ Completed' : '❌ Pending'}
                    </p>
                </div>
            ) : (
                <p>Loading secure data via ASP.NET Proxy...</p>
            )}


            <h2>📝 External API Task</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            
            {todo ? (
                <div style={{ 
                    background: todo.completed ? '#dff6dd' : '#fde7e9', 
                    padding: '20px', 
                    borderRadius: '8px',
                    border: '1px solid #ccc'
                }}>
                    <h3 style={{ margin: '0 0 10px 0' }}>{todo.title}</h3>
                    <p><strong>Task ID:</strong> {todo.id}</p>
                    <p><strong>Assigned User ID:</strong> {todo.userId}</p>
                    <p>
                        <strong>Status: </strong> 
                        {todo.completed ? '✅ Completed' : '❌ Pending'}
                    </p>
                </div>
            ) : (
                <p>Loading secure data via ASP.NET Proxy...</p>
            )}
        </div>

        
    );
};

export default DashboardHome;