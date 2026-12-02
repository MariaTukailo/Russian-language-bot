import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getTopicById } from '../../api/topics';

export default function TopicDetail() {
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

    if (loading) return <p style={{ textAlign: 'center', marginTop: 50 }}>Загрузка...</p>;
    if (!topic) return <p style={{ textAlign: 'center', marginTop: 50 }}>Тема не найдена</p>;

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto', padding: '30px 16px' }}>
            <button
                onClick={() => navigate('/map')}
                style={{
                    background: 'none', border: 'none', color: 'var(--color-primary)',
                    fontSize: '16px', fontWeight: '600', cursor: 'pointer',
                    marginBottom: '30px', display: 'flex', alignItems: 'center', gap: '8px'
                }}
            >
                ← Вернуться на карту
            </button>

            <h1 style={{ fontSize: '32px', fontWeight: '900', textAlign: 'center', marginBottom: '40px' }}>
                {topic.title}
            </h1>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div
                    onClick={() => navigate(`/student/topic/${topic.id}/video`)}
                    style={{ background: 'var(--color-card)', padding: '20px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '20px', cursor: 'pointer', border: '2px solid transparent' }}
                >
                    <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: '#4d9aff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px' }}>🎬</div>
                    <h3 style={{ margin: 0, fontSize: '20px' }}>Видеоурок</h3>
                </div>

                <div
                    onClick={() => navigate(`/student/topic/${topic.id}/conspect`)}
                    style={{ background: 'var(--color-card)', padding: '20px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '20px', cursor: 'pointer', border: '2px solid transparent' }}
                >
                    <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: '#26c281', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px' }}>📖</div>
                    <h3 style={{ margin: 0, fontSize: '20px' }}>Конспект</h3>
                </div>

                <div
                    onClick={() => navigate(`/student/topic/${topic.id}/tests`)}
                    style={{ background: 'var(--color-card)', padding: '20px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '20px', cursor: 'pointer', border: '2px solid transparent' }}
                >
                    <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: '#ff6b6b', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px' }}>📝</div>
                    <h3 style={{ margin: 0, fontSize: '20px' }}>Тесты</h3>
                </div>
            </div>
        </div>
    );
}