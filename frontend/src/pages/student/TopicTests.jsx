import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getTopicById } from '../../api/topics';

export default function TopicTests() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [topic, setTopic] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        getTopicById(id)
            .then(data => { setTopic(data); setLoading(false); })
            .catch(() => { setError(true); setLoading(false); });
    }, [id]);

    if (loading) return <p style={{ textAlign: 'center', marginTop: 50, fontSize: 20 }}>Загрузка...</p>;
    if (error || !topic) return <p style={{ textAlign: 'center', marginTop: 50, fontSize: 20, color: 'red' }}>Ошибка загрузки темы</p>;

    const tests = topic.tests || [];

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '40px 20px' }}>

            {/* Кнопка назад — как в конспекте (пилюля) */}
            <button
                onClick={() => navigate('/map')}
                style={{
                    background: 'var(--color-card)', border: '1px solid var(--color-border)',
                    padding: '12px 24px', borderRadius: '50px', cursor: 'pointer',
                    fontSize: '16px', fontWeight: '600', marginBottom: '30px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
                }}
            >
                ← Вернуться на карту
            </button>

            {/* ЯРКИЙ КРАСНЫЙ ЗАГОЛОВОК — как градиент в конспекте, но красный */}
            <div style={{
                background: 'linear-gradient(135deg, #ff6b6b 0%, #ff8e8e 100%)',
                color: 'white',
                padding: '32px', borderRadius: '28px', fontSize: '32px',
                fontWeight: '900', textAlign: 'center', marginBottom: '40px',
                boxShadow: '0 15px 35px rgba(255, 107, 107, 0.4)',
                textShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
                📝 {topic.title}
            </div>

            {/* Список тестов — карточки в стиле конспекта */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {tests.length > 0 ? (
                    tests.map((test, index) => (
                        <div
                            key={test.id}
                            onClick={() => navigate(`/test/${test.id}/take`)}
                            style={{
                                background: 'var(--color-card)', padding: '24px',
                                borderRadius: '24px', border: '2px solid #fde8e8',
                                boxShadow: '0 10px 40px rgba(0,0,0,0.05)',
                                display: 'flex', alignItems: 'center', gap: '20px',
                                cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s'
                            }}
                            onMouseOver={e => {
                                e.currentTarget.style.transform = 'translateY(-3px)';
                                e.currentTarget.style.boxShadow = '0 15px 45px rgba(255, 107, 107, 0.15)';
                            }}
                            onMouseOut={e => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = '0 10px 40px rgba(0,0,0,0.05)';
                            }}
                        >
                            {/* Кружок с иконкой — как в конспекте */}
                            <div style={{
                                width: '60px', height: '60px', borderRadius: '50%',
                                background: 'linear-gradient(135deg, #ff6b6b, #ff8e8e)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: '28px', color: 'white', flexShrink: 0,
                                boxShadow: '0 6px 16px rgba(255, 107, 107, 0.35)'
                            }}>
                                📋
                            </div>

                            {/* Текст */}
                            <div style={{ flex: 1 }}>
                                <div style={{ fontSize: '20px', fontWeight: '800', color: '#333', marginBottom: '4px' }}>
                                    Тест {index + 1}: {test.title}
                                </div>
                                <div style={{ fontSize: '14px', color: 'var(--color-text-muted)' }}>
                                    {test.questions?.length || 0} вопросов
                                </div>
                            </div>

                            {/* Стрелка */}
                            <div style={{ fontSize: '28px', color: '#ff6b6b', fontWeight: '700' }}>›</div>
                        </div>
                    ))
                ) : (
                    <div style={{
                        textAlign: 'center', padding: '60px 20px', background: '#fff5f5',
                        borderRadius: '24px', color: '#ff6b6b', fontSize: '20px', fontWeight: '600',
                        border: '2px dashed #ffb3b3'
                    }}>
                        🚫 Тесты к этой теме еще не добавлены
                    </div>
                )}
            </div>
        </div>
    );
}