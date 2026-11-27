import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCurrentUser } from '../../hooks/useAuth';
import { getUserHistory, getHistoryDetails } from '../../api/history';

export default function History() {
    const user = getCurrentUser();
    const navigate = useNavigate();
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user?.id) return;

        getUserHistory(user.id)
            .then(list => {
                // КОСТЫЛЬ: подтягиваем детали для каждой попытки
                return Promise.all(
                    list.map(h => getHistoryDetails(h.id).catch(() => null))
                );
            })
            .then(details => {
                // Фильтруем null (если какая-то попытка не загрузилась)
                setHistory(details.filter(Boolean));
            })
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
                background: 'linear-gradient(135deg, #7c5cff 0%, #9b82ff 100%)',
                color: 'white', padding: '32px', borderRadius: '28px', fontSize: '32px',
                fontWeight: '900', textAlign: 'center', marginBottom: '40px',
                boxShadow: '0 15px 35px rgba(124, 92, 255, 0.4)',
                textShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
                📖 История тестов
            </div>

            {loading ? (
                <p style={{ textAlign: 'center', fontSize: 18 }}>Загрузка...</p>
            ) : history.length === 0 ? (
                <div style={{
                    textAlign: 'center', padding: '60px 20px', background: '#f5f3ff',
                    borderRadius: '24px', color: '#7c5cff', fontSize: '20px', fontWeight: '600',
                    border: '2px dashed #d4ccff'
                }}>
                    📝 Ты ещё не проходил ни одного теста
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {history.map(h => {
                        const correct = h.correctAnswers ?? 0;
                        const total = h.totalQuestions ?? 0;
                        const pct = total > 0 ? Math.round((correct / total) * 100) : 0;

                        const color = pct >= 80 ? '#26c281' : pct >= 50 ? '#ffb84d' : '#ff6b6b';

                        return (
                            <div
                                key={h.id}
                                onClick={() => navigate(`/history/${h.id}`)}
                                style={{
                                    background: 'var(--color-card)', padding: '20px',
                                    borderRadius: '20px', border: '2px solid var(--color-border)',
                                    display: 'flex', alignItems: 'center', gap: '16px',
                                    cursor: 'pointer', transition: 'transform 0.15s, box-shadow 0.15s'
                                }}
                                onMouseOver={e => {
                                    e.currentTarget.style.transform = 'translateY(-2px)';
                                    e.currentTarget.style.boxShadow = '0 6px 16px rgba(0,0,0,0.06)';
                                }}
                                onMouseOut={e => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = 'none';
                                }}
                            >
                                <div style={{
                                    width: '56px', height: '56px', borderRadius: '50%',
                                    background: `${color}20`, color,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontSize: '18px', fontWeight: '800', flexShrink: 0
                                }}>
                                    {pct}%
                                </div>

                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <div style={{ fontSize: '17px', fontWeight: '700', marginBottom: '4px' }}>
                                        {h.testTitle || 'Тест'}
                                    </div>
                                    <div style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>
                                        {h.completedAt ? new Date(h.completedAt).toLocaleString('ru-RU') : '—'}
                                    </div>
                                </div>

                                <div style={{ fontSize: '14px', color: 'var(--color-text-muted)', textAlign: 'right' }}>
                                    <div style={{ fontWeight: '700', color, fontSize: '16px' }}>
                                        {correct}/{total}
                                    </div>
                                    <div>правильных</div>
                                </div>

                                <div style={{ fontSize: '28px', color: 'var(--color-text-muted)' }}>›</div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}