import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCurrentUser } from '../../hooks/useAuth';
import { getSections } from '../../api/sections';

export default function Map() {
    const user = getCurrentUser();
    const navigate = useNavigate();
    const [sections, setSections] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getSections()
            .then(data => {
                setSections(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Ошибка загрузки карты:", err);
                setLoading(false);
            });
    }, []);

    return (
        <div style={{ width: '100%', paddingBottom: '60px' }}>

            {/* Шапка */}
            <header style={{
                display: 'grid', gridTemplateColumns: '1fr auto 1fr',
                alignItems: 'center', marginBottom: '50px', paddingTop: '40px',
                paddingLeft: '20px', paddingRight: '20px', gap: '20px'
            }}>
                <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                    <div
                        onClick={() => navigate('/profile')}
                        style={{
                            display: 'flex', alignItems: 'center', gap: '16px',
                            cursor: 'pointer', background: 'var(--color-card)',
                            padding: '12px 28px 12px 12px', borderRadius: '50px',
                            border: '1px solid var(--color-border)',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
                        }}
                    >
                        <div style={{
                            width: '56px', height: '56px', borderRadius: '50%',
                            background: 'var(--color-primary)', color: 'white',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: '24px', fontWeight: 'bold'
                        }}>
                            {user?.username?.[0]?.toUpperCase() || '?'}
                        </div>
                        <div>
                            <div style={{ fontSize: '18px', fontWeight: '700' }}>{user?.username}</div>
                            <div style={{ fontSize: '14px', color: 'var(--color-text-muted)' }}>Мой профиль</div>
                        </div>
                    </div>
                </div>

                <h1 style={{ fontSize: 'clamp(48px, 8vw, 80px)', color: 'var(--color-primary)', margin: 0, fontWeight: '900', letterSpacing: '2px', textAlign: 'center' }}>
                    Карта
                </h1>

                <div></div>
            </header>

            {/* Контент */}
            <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 20px', display: 'flex', flexDirection: 'column', gap: '50px' }}>
                {loading ? (
                    <p style={{ textAlign: 'center', fontSize: '20px' }}>Загрузка...</p>
                ) : sections.length === 0 ? (
                    <p style={{ textAlign: 'center', fontSize: '20px' }}>Разделов пока нет.</p>
                ) : (
                    sections.map((section) => (
                        <div key={section.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

                            {/* ПРЯМОУГОЛЬНИК РАЗДЕЛА */}
                            <div style={{
                                background: 'var(--color-primary)',
                                color: 'white',
                                padding: '24px 48px',
                                borderRadius: '20px',
                                fontSize: '32px',
                                fontWeight: '800',
                                marginBottom: '40px',
                                textAlign: 'center',
                                width: '100%',
                                boxShadow: '0 10px 30px rgba(124, 92, 255, 0.3)'
                            }}>
                                {section.title}
                            </div>

                            {/* СПИСОК ТЕМ */}
                            {section.topics && section.topics.length > 0 ? (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', width: '100%', alignItems: 'center' }}>
                                    {section.topics.map((topic) => (
                                        <div
                                            key={topic.id}
                                            style={{
                                                display: 'flex',
                                                flexDirection: 'column',
                                                alignItems: 'center',
                                                width: '100%',
                                                background: 'var(--color-card)',
                                                borderRadius: '32px',
                                                padding: '40px 20px',
                                                boxShadow: '0 8px 30px rgba(0,0,0,0.05)',
                                                border: '1px solid var(--color-border)'
                                            }}
                                        >
                                            {/* ПРЯМОУГОЛЬНИК ТЕМЫ */}
                                            <div style={{
                                                background: 'var(--color-primary-light)',
                                                color: 'var(--color-primary)',
                                                padding: '16px 48px',
                                                borderRadius: '16px',
                                                fontSize: '28px',
                                                fontWeight: '800',
                                                textAlign: 'center',
                                                width: '100%',
                                                maxWidth: '600px',
                                                marginBottom: '40px',
                                            }}>
                                                {topic.title}
                                            </div>

                                            {/* КРУЖОЧКИ В РЯД */}
                                            <div style={{
                                                display: 'flex',
                                                flexDirection: 'row',
                                                justifyContent: 'center',
                                                gap: '40px',
                                                width: '100%',
                                                flexWrap: 'wrap'
                                            }}>

                                                {/* Видео */}
                                                <div
                                                    onClick={() => navigate(`/topic/${topic.id}/video`)} // <-- ИСПРАВЛЕНО
                                                    style={{
                                                        width: '110px', height: '110px', borderRadius: '50%',
                                                        background: '#4d9aff', color: 'white',
                                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                        fontSize: '50px', boxShadow: '0 10px 25px rgba(77, 154, 255, 0.4)',
                                                        cursor: 'pointer', transition: 'transform 0.2s'
                                                    }}
                                                    onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                                                    onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                                >
                                                    🎬
                                                </div>

                                                {/* Конспект */}
                                                <div
                                                    onClick={() => navigate(`/topic/${topic.id}/conspect`)} // <-- ИСПРАВЛЕНО
                                                    style={{
                                                        width: '110px', height: '110px', borderRadius: '50%',
                                                        background: '#26c281', color: 'white',
                                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                        fontSize: '50px', boxShadow: '0 10px 25px rgba(38, 194, 129, 0.4)',
                                                        cursor: 'pointer', transition: 'transform 0.2s'
                                                    }}
                                                    onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                                                    onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                                >
                                                    📖
                                                </div>

                                                {/* Тесты (если они нужны, оставь, если нет - удали этот блок) */}
                                                <div
                                                    onClick={() => navigate(`/topic/${topic.id}/tests`)} // <-- ИСПРАВЛЕНО
                                                    style={{
                                                        width: '110px', height: '110px', borderRadius: '50%',
                                                        background: '#ff6b6b', color: 'white',
                                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                        fontSize: '50px', boxShadow: '0 10px 25px rgba(255, 107, 107, 0.4)',
                                                        cursor: 'pointer', transition: 'transform 0.2s'
                                                    }}
                                                    onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                                                    onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                                >
                                                    📝
                                                </div>

                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p style={{ textAlign: 'center', color: '#999', fontSize: '20px' }}>В этом разделе пока нет тем</p>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}