import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCurrentUser } from '../../hooks/useAuth';
import { getUserAchievements } from '../../api/achievements';

export default function Achievements() {
    const user = getCurrentUser();
    const navigate = useNavigate();
    const [achievements, setAchievements] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user?.id) return;
        getUserAchievements(user.id)
            .then(setAchievements)
            .catch(console.error)
            .finally(() => setLoading(false));
    }, [user?.id]);

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px 20px' }}>
            <button
                onClick={() => navigate('/profile')}
                style={{
                    background: 'var(--color-card)', border: '1px solid var(--color-border)',
                    padding: '12px 24px', borderRadius: '50px', cursor: 'pointer',
                    fontSize: '16px', fontWeight: '600', marginBottom: '30px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
                }}
            >
                ← В профиль
            </button>

            <div style={{
                background: 'linear-gradient(135deg, #ffd700 0%, #ffb84d 100%)',
                color: 'white', padding: '32px', borderRadius: '28px', fontSize: '32px',
                fontWeight: '900', textAlign: 'center', marginBottom: '40px',
                boxShadow: '0 15px 35px rgba(255, 184, 77, 0.4)',
                textShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
                🏆 Мои достижения
            </div>

            {loading ? (
                <p style={{ textAlign: 'center', fontSize: 18 }}>Загрузка...</p>
            ) : achievements.length === 0 ? (
                <div style={{
                    textAlign: 'center', padding: '60px 20px', background: '#fffdf5',
                    borderRadius: '24px', color: '#ffb84d', fontSize: '20px', fontWeight: '600',
                    border: '2px dashed #ffe0a3'
                }}>
                    🎯 Пока нет достижений. Пройди тесты, чтобы получить первые!
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '16px' }}>
                    {achievements.map(a => (
                        <div key={a.id} style={{
                            background: 'var(--color-card)', padding: '24px', borderRadius: '20px',
                            border: '2px solid #ffe0a3', textAlign: 'center',
                            boxShadow: '0 6px 20px rgba(255, 184, 77, 0.15)'
                        }}>
                            <div style={{ fontSize: '48px', marginBottom: '12px' }}>🏆</div>
                            <div style={{ fontSize: '18px', fontWeight: '700', marginBottom: '8px', color: '#333' }}>
                                {a.name}
                            </div>
                            <div style={{ fontSize: '14px', color: 'var(--color-text-muted)' }}>
                                {a.numberPoints || a.points || 0} очков
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}