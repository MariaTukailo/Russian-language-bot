import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCurrentUser, logout } from '../../hooks/useAuth';
import { getUserById } from '../../api/users';

export default function Profile() {
    const navigate = useNavigate();
    const [user, setUser] = useState(getCurrentUser());
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user?.id) {
            getUserById(user.id)
                .then(data => {
                    setUser(data);
                    localStorage.setItem('currentUser', JSON.stringify(data));
                    setLoading(false);
                })
                .catch(err => {
                    console.error(err);
                    setLoading(false);
                });
        }
    }, [user?.id]);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    if (!user) return null;

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', paddingBottom: '40px', padding: '0 16px' }}>

            {/* Огромный заголовок */}
            <header style={{ textAlign: 'center', marginBottom: '40px', paddingTop: '30px' }}>
                <h1 style={{
                    fontSize: 'clamp(40px, 8vw, 64px)',
                    color: 'var(--color-primary)',
                    margin: 0,
                    fontWeight: '900',
                    letterSpacing: '2px'
                }}>
                    Профиль
                </h1>
            </header>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                {/* Блок с именем и аватаркой */}
                <div className="section-row" style={{ justifyContent: 'center', padding: '40px 20px', flexDirection: 'column' }}>
                    <div style={{
                        width: '100px', height: '100px', borderRadius: '50%',
                        background: 'var(--color-primary)', color: 'white',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '40px', fontWeight: 'bold', marginBottom: '20px'
                    }}>
                        {user.username[0].toUpperCase()}
                    </div>
                    <h2 style={{ margin: 0, fontSize: '32px', fontWeight: '700' }}>{user.username}</h2>
                </div>

                {/* Блок с очками */}
                <div className="section-row" style={{ justifyContent: 'space-between', padding: '24px', alignItems: 'center' }}>
                    <div className="section-title" style={{ fontSize: '22px', fontWeight: '600' }}>🪙 Количество очков</div>
                    <div style={{ fontSize: '28px', fontWeight: '800', color: 'var(--color-primary)' }}>
                        {loading ? '...' : user.coins}
                    </div>
                </div>

                {/* Кнопки навигации */}
                <div
                    className="section-row"
                    style={{ cursor: 'pointer', padding: '24px', alignItems: 'center' }}
                    onClick={() => navigate('/achievements')}
                >
                    <div className="section-title" style={{ fontSize: '22px', fontWeight: '600' }}>🏆 Достижения</div>
                    <div className="section-arrow">›</div>
                </div>

                <div
                    className="section-row"
                    style={{ cursor: 'pointer', padding: '24px', alignItems: 'center' }}
                    onClick={() => navigate('/history')}
                >
                    <div className="section-title" style={{ fontSize: '22px', fontWeight: '600' }}>📖 История</div>
                    <div className="section-arrow">›</div>
                </div>

                {/* Кнопки выхода и возврата */}
                <div style={{ display: 'flex', gap: '16px', marginTop: '32px', flexWrap: 'wrap' }}>
                    <button
                        className="btn btn-ghost"
                        style={{ flex: 1, padding: '18px', fontSize: '18px', background: 'white', border: '1px solid var(--color-border)' }}
                        onClick={() => navigate('/map')}
                    >
                        ← На карту
                    </button>
                    <button
                        className="btn btn-primary"
                        style={{ flex: 1, padding: '18px', fontSize: '18px', background: '#fee', color: 'var(--color-danger)', boxShadow: 'none' }}
                        onClick={handleLogout}
                    >
                        Выйти
                    </button>
                </div>

            </div>
        </div>
    );
}