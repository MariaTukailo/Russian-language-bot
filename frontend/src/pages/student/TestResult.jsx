import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function TestResult() {
    const navigate = useNavigate();
    const location = useLocation();

    const result = location.state?.result;
    const testTitle = location.state?.testTitle || 'Тест';

    const [loading, setLoading] = useState(!result);

    useEffect(() => {
        if (!result) {
            navigate('/map');
        } else {
            setLoading(false);
        }
    }, [result, navigate]);

    if (loading) {
        return <p style={{ textAlign: 'center', marginTop: 50, fontSize: 20 }}>Загрузка результатов...</p>;
    }

    const correct = result?.correctAnswers || 0;
    const total = result?.totalQuestions || 1;
    const percentage = Math.round((correct / total) * 100);
    const achievements = result?.newAchievements || [];

    const getResultColor = () => {
        if (percentage >= 80) return '#26c281';
        if (percentage >= 50) return '#ffb84d';
        return '#ff6b6b';
    };

    const getMotivationText = () => {
        if (percentage === 100) return 'Идеально! Ты настоящий знаток! 🏆';
        if (percentage >= 80) return 'Отличный результат! Так держать! 🎉';
        if (percentage >= 50) return 'Неплохо, но есть куда расти! 💪';
        return 'Не расстраивайся, повтори тему и попробуй снова! 📚';
    };

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto', padding: '40px 20px', textAlign: 'center' }}>

            <div style={{
                background: 'var(--color-card)', borderRadius: '32px',
                padding: '40px 24px', border: `2px solid ${getResultColor()}33`,
                boxShadow: '0 10px 40px rgba(0,0,0,0.05)'
            }}>
                <div style={{ fontSize: '64px', marginBottom: '10px' }}>
                    {percentage >= 80 ? '🎉' : percentage >= 50 ? '🤔' : '📚'}
                </div>

                <div style={{ fontSize: '72px', fontWeight: '900', color: getResultColor(), marginBottom: '8px', lineHeight: 1 }}>
                    {percentage}%
                </div>

                <h1 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '8px', color: '#333' }}>
                    {testTitle}
                </h1>

                <p style={{ fontSize: '16px', color: 'var(--color-text-muted)', marginBottom: '24px' }}>
                    Правильных ответов: <strong style={{ color: '#333' }}>{correct}</strong> из <strong style={{ color: '#333' }}>{total}</strong>
                </p>

                <p style={{ fontSize: '18px', fontWeight: '600', color: 'var(--color-text)', marginBottom: '32px', lineHeight: 1.4 }}>
                    {result?.message || getMotivationText()}
                </p>

                {achievements.length > 0 && (
                    <div style={{ marginBottom: '32px' }}>
                        <p style={{ fontSize: '14px', color: 'var(--color-text-muted)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700 }}>
                            Новые достижения
                        </p>
                        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px' }}>
                            {achievements.map(ach => (
                                <span key={ach.id} style={{
                                    background: 'linear-gradient(135deg, #ffd700, #ffb84d)',
                                    color: '#fff', padding: '10px 20px', borderRadius: '50px',
                                    fontWeight: '700', fontSize: '14px',
                                    boxShadow: '0 4px 12px rgba(255, 184, 77, 0.4)'
                                }}>
                                    🏆 {ach.name}
                                </span>
                            ))}
                        </div>
                    </div>
                )}

                {/* Кнопки действий */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <button
                        onClick={() => navigate('/map')}
                        style={{
                            width: '100%', padding: '16px', borderRadius: '16px', border: 'none',
                            background: 'var(--color-primary)', color: 'white',
                            fontSize: '16px', fontWeight: '700', cursor: 'pointer',
                            boxShadow: '0 4px 15px rgba(124, 92, 255, 0.3)'
                        }}
                    >
                        Вернуться на карту
                    </button>

                    {/* ССЫЛКА НА ИСТОРИЮ ДЛЯ РАЗБОРА ОШИБОК */}
                    <button
                        onClick={() => navigate('/history')}
                        style={{
                            width: '100%', padding: '16px', borderRadius: '16px',
                            border: '2px solid var(--color-border)', background: 'transparent',
                            color: 'var(--color-text)', fontSize: '16px', fontWeight: '600', cursor: 'pointer',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                            transition: 'background 0.2s'
                        }}
                        onMouseOver={e => e.currentTarget.style.background = 'var(--color-bg)'}
                        onMouseOut={e => e.currentTarget.style.background = 'transparent'}
                    >
                        🔍 Посмотреть разбор ошибок в Истории
                    </button>
                </div>
            </div>
        </div>
    );
}