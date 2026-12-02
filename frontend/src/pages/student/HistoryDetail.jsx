import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getHistoryDetails } from '../../api/history';

export default function HistoryDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [detail, setDetail] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!id) return;
        getHistoryDetails(id)
            .then(data => setDetail(data))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) {
        return <p style={{ textAlign: 'center', marginTop: 50, fontSize: 18 }}>Загрузка разбора...</p>;
    }

    if (!detail) {
        return (
            <div style={{ textAlign: 'center', marginTop: 50 }}>
                <p style={{ fontSize: 18, marginBottom: 20 }}>Не удалось загрузить детали теста</p>
                <button onClick={() => navigate('/history')}>← Назад к истории</button>
            </div>
        );
    }

    const correct = detail.correctAnswers ?? 0;
    const total = detail.totalQuestions ?? 0;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    const color = pct >= 80 ? '#26c281' : pct >= 50 ? '#ffb84d' : '#ff6b6b';

    const answers = detail.answers || [];

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '40px 20px' }}>
            <button
                onClick={() => navigate('/history')}
                style={{
                    background: 'var(--color-card)', border: '1px solid var(--color-border)',
                    padding: '12px 24px', borderRadius: '50px', cursor: 'pointer',
                    fontSize: '16px', fontWeight: '600', marginBottom: '30px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
                }}
            >
                ← К истории тестов
            </button>

            {/* Шапка с общим результатом */}
            <div style={{
                background: 'var(--color-card)', padding: '28px', borderRadius: '24px',
                border: `2px solid ${color}40`, marginBottom: '30px',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px'
            }}>
                <div>
                    <h1 style={{ fontSize: '24px', fontWeight: '800', margin: '0 0 8px 0' }}>
                        {detail.testTitle || 'Разбор теста'}
                    </h1>
                    <div style={{ fontSize: '14px', color: 'var(--color-text-muted)' }}>
                        {detail.completedAt ? new Date(detail.completedAt).toLocaleString('ru-RU') : ''}
                    </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '32px', fontWeight: '900', color }}>{pct}%</div>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--color-text-muted)' }}>
                        {correct} из {total} правильно
                    </div>
                </div>
            </div>

            {/* Список вопросов с разбором */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {answers.map((item, idx) => {
                    const isCorrect = Boolean(item.correct);

                    return (
                        <div
                            key={idx}
                            style={{
                                background: 'var(--color-card)',
                                padding: '20px',
                                borderRadius: '20px',
                                border: `2px solid ${isCorrect ? '#26c281' : '#ff6b6b'}`,
                                boxShadow: '0 4px 12px rgba(0,0,0,0.03)'
                            }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', marginBottom: '12px' }}>
                                <div style={{ fontSize: '17px', fontWeight: '700' }}>
                                    {idx + 1}. {item.questionText}
                                </div>
                                <span style={{ fontSize: '20px' }}>{isCorrect ? '✅' : '❌'}</span>
                            </div>

                            <div style={{
                                padding: '10px 14px',
                                borderRadius: '12px',
                                background: isCorrect ? '#26c28115' : '#ff6b6b15',
                                color: isCorrect ? '#1e9e68' : '#d94848',
                                fontSize: '15px',
                                fontWeight: '600',
                                marginBottom: !isCorrect && item.correctText ? '8px' : '0'
                            }}>
                                Ваш ответ: {item.selectedText || 'Нет ответа'}
                            </div>

                            {!isCorrect && item.correctText && (
                                <div style={{
                                    padding: '10px 14px',
                                    borderRadius: '12px',
                                    background: '#26c28115',
                                    color: '#1e9e68',
                                    fontSize: '15px',
                                    fontWeight: '600'
                                }}>
                                    Правильный ответ: {item.correctText}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
