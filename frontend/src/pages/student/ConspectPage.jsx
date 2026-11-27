import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getTopicById } from '../../api/topics';

export default function ConspectPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [topic, setTopic] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getTopicById(id)
            .then(data => {
                setTopic(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, [id]);

    if (loading) return <p style={{ textAlign: 'center', marginTop: 50, fontSize: '20px' }}>Загрузка...</p>;
    if (!topic) return <p style={{ textAlign: 'center', marginTop: 50, fontSize: '20px', color: 'red' }}>Тема не найдена</p>;

    const urls = topic.conspectUrls || topic.conspecTurls || [];

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '40px 20px' }}>
            {/* Кнопка назад */}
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

            {/* ЯРКИЙ ЗАГОЛОВОК (Градиент) */}
            <div style={{
                background: 'linear-gradient(135deg, #26c281 0%, #3be09a 100%)',
                color: 'white',
                padding: '32px', borderRadius: '28px', fontSize: '32px',
                fontWeight: '900', textAlign: 'center', marginBottom: '40px',
                boxShadow: '0 15px 35px rgba(38, 194, 129, 0.4)',
                textShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
                📖 {topic.title}
            </div>

            {/* Страницы конспекта */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                {urls.length > 0 ? (
                    urls.map((url, index) => (
                        <div
                            key={index}
                            style={{
                                background: 'var(--color-card)', padding: '20px',
                                borderRadius: '24px', border: '2px solid #e8f8f0',
                                boxShadow: '0 10px 40px rgba(0,0,0,0.05)',
                                display: 'flex', flexDirection: 'column', alignItems: 'center'
                            }}
                        >
                            <span style={{ fontSize: '14px', fontWeight: '800', color: '#26c281', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                Страница {index + 1}
                            </span>
                            <img
                                src={url}
                                alt={`Страница ${index + 1}`}
                                style={{ width: '100%', borderRadius: '12px', objectFit: 'contain' }}
                            />
                        </div>
                    ))
                ) : (
                    <div style={{
                        textAlign: 'center', padding: '60px 20px', background: '#f0fdf7',
                        borderRadius: '24px', color: '#26c281', fontSize: '20px', fontWeight: '600',
                        border: '2px dashed #a3ebc5'
                    }}>
                        🚫 Конспект к этой теме еще не добавлен
                    </div>
                )}
            </div>
        </div>
    );
}