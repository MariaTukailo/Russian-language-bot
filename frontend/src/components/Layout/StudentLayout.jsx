import { Outlet, useNavigate } from 'react-router-dom';
import { getCurrentUser } from '../../hooks/useAuth';
import { useEffect } from 'react';

export default function StudentLayout() {
    const user = getCurrentUser();
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate('/login');
        }
    }, [user, navigate]);

    if (!user) return null;

    return (
        // Заменили admin-layout на простой контейнер
        <div style={{ minHeight: '100vh', background: 'var(--color-bg)' }}>
            <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
                <Outlet />
            </main>
        </div>
    );
}