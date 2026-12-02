import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getTopicById } from '../../api/topics';

const getYouTubeId = (url) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
}

export default function VideoPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [topic, setTopic] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        getTopicById(id)
            .then(data => {
                setTopic(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setError(true);
                setLoading(false);
            });
    }, [id]);

    if (loading) return <p style={{ textAlign: 'center', marginTop: 50, fontSize: '20px' }}>Загрузка...</p>;
    if (error || !topic) return <p style={{ textAlign: 'center', marginTop: 50, fontSize: '20px', color: 'red' }}>Ошибка загрузки темы</p>;

    const videoUrl = topic.video?.url || topic.videoUrl || null;
    const ytId = getYouTubeId(videoUrl);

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
                background: 'linear-gradient(135deg, #4d9aff 0%, #6bb6ff 100%)',
                color: 'white',
                padding: '32px', borderRadius: '28px', fontSize: '32px',
                fontWeight: '900', textAlign: 'center', marginBottom: '40px',
                boxShadow: '0 15px 35px rgba(77, 154, 255, 0.4)',
                textShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
                🎬 {topic.title}
            </div>

            {/* Контент */}
            <div style={{
                background: 'var(--color-card)', borderRadius: '32px', padding: '40px',
                boxShadow: '0 10px 40px rgba(0,0,0,0.05)', border: '1px solid var(--color-border)'
            }}>
                {ytId ? (
                    <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, borderRadius: '20px', overflow: 'hidden', marginBottom: '30px', boxShadow: '0 8px 24px rgba(0,0,0,0.15)' }}>
                        <iframe
                            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                            src={`https://www.youtube.com/embed/${ytId}`}
                            title="YouTube video player" frameBorder="0" allowFullScreen
                        ></iframe>
                    </div>
                ) : (
                    <div style={{
                        textAlign: 'center', padding: '60px 20px', background: '#f0f7ff',
                        borderRadius: '20px', color: '#4d9aff', fontSize: '20px', fontWeight: '600'
                    }}>
                        🚫 Видео к этой теме еще не добавлено
                    </div>
                )}

                <h3 style={{ margin: '0 0 16px', fontSize: '24px', color: '#333' }}>Описание урока</h3>
                <p style={{ margin: 0, fontSize: '18px', lineHeight: '1.6', color: 'var(--color-text-muted)' }}>
                    {topic.description || 'Описание к этой теме пока не добавлено.'}
                </p>
            </div>
        </div>
    );
}