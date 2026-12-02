import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getTestById, submitTest } from '../../api/tests';
import { getCurrentUser } from '../../hooks/useAuth';
import ConfirmModal from '../../components/ConfirmModal'; // <-- ДОБАВЛЕН ИМПОРТ

export default function TestTaking() {
    const { id } = useParams();
    const navigate = useNavigate();
    const user = getCurrentUser();

    const [test, setTest] = useState(null);
    const [currentQIndex, setCurrentQIndex] = useState(0);
    const [answers, setAnswers] = useState({});
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState(null);

    // НОВОЕ СОСТОЯНИЕ ДЛЯ МОДАЛКИ
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);

    useEffect(() => {
        if (!user) {
            navigate('/login');
        }
    }, [user, navigate]);

    useEffect(() => {
        if (!id) return;
        getTestById(id)
            .then(data => {
                console.log('📥 Тест загружен:', data);
                setTest(data);
                setLoading(false);
            })
            .catch(err => {
                console.error('❌ Ошибка загрузки теста:', err);
                setError('Не удалось загрузить тест. Проверь, что бэкенд запущен и тест с id=' + id + ' существует.');
                setLoading(false);
            });
    }, [id]);

    const handleOptionSelect = (questionId, optionId) => {
        setAnswers(prev => ({ ...prev, [questionId]: optionId }));
    };

    // 1. При клике на кнопку просто открываем модалку
    const handleFinishClick = () => {
        if (!user?.id) {
            setError('Пользователь не авторизован');
            return;
        }
        setIsConfirmOpen(true);
    };

    // 2. Реальная отправка теста (вызывается из модалки)
    const handleSubmitConfirm = () => {
        setIsConfirmOpen(false); // Закрываем модалку
        setSubmitting(true);

        const payload = {
            testId: Number(id),
            userId: user.id,
            answers: Object.entries(answers).map(([qId, optId]) => ({
                questionId: Number(qId),
                selectedOptionIds: [Number(optId)]
            }))
        };
        console.log('📤 Отправляем:', payload);

        submitTest(payload)
            .then(result => {
                console.log('✅ Результат:', result);
                navigate(`/test/${id}/result`, { state: { result, testTitle: test.title } });
            })
            .catch(err => {
                console.error('❌ Ошибка сдачи:', err);
                const msg = err?.response?.data?.message || err?.message || 'Неизвестная ошибка';
                setError('Ошибка при сдаче теста: ' + msg);
                setSubmitting(false);
            });
    };

    if (loading) return <p style={{ textAlign: 'center', marginTop: 50, fontSize: 20 }}>Загрузка теста...</p>;
    if (error) return (
        <div style={{ maxWidth: 600, margin: '50px auto', padding: 24, background: '#fff5f5', border: '2px solid #ffb3b3', borderRadius: 16, color: '#ff6b6b', textAlign: 'center' }}>
            <p style={{ fontSize: 18, fontWeight: 700 }}>⚠️ {error}</p>
            <button className="btn btn-ghost" onClick={() => navigate(-1)} style={{ marginTop: 16 }}>← Назад</button>
        </div>
    );
    if (!test) return <p style={{ textAlign: 'center', marginTop: 50, color: 'red' }}>Тест не найден</p>;
    if (!test.questions || test.questions.length === 0) return (
        <div style={{ maxWidth: 600, margin: '50px auto', padding: 24, background: 'var(--color-card)', borderRadius: 16, textAlign: 'center', border: '2px dashed var(--color-border)' }}>
            <p style={{ fontSize: 18 }}>В этом тесте пока нет вопросов.</p>
            <button className="btn btn-primary" onClick={() => navigate(-1)} style={{ marginTop: 16 }}>← Назад</button>
        </div>
    );

    const question = test.questions[currentQIndex];
    const total = test.questions.length;
    const progress = ((currentQIndex + 1) / total) * 100;
    const isAnswered = answers[question.id] != null;
    const isLast = currentQIndex === total - 1;

    return (
        <div style={{ maxWidth: '700px', margin: '0 auto', padding: '40px 20px', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

            <button
                onClick={() => navigate(`/topic/${test.topicId || id}/tests`)}
                style={{
                    background: 'var(--color-card)', border: '1px solid var(--color-border)',
                    padding: '12px 24px', borderRadius: '50px', cursor: 'pointer',
                    fontSize: '16px', fontWeight: '600', marginBottom: '24px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.05)', alignSelf: 'flex-start'
                }}
            >
                ← К списку тестов
            </button>

            <div style={{
                background: 'linear-gradient(135deg, #ff6b6b 0%, #ff8e8e 100%)',
                color: 'white', padding: '24px', borderRadius: '24px', fontSize: '24px',
                fontWeight: '900', textAlign: 'center', marginBottom: '24px',
                boxShadow: '0 10px 30px rgba(255, 107, 107, 0.35)'
            }}>
                📝 {test.title}
            </div>

            <div style={{ marginBottom: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px', color: 'var(--color-text-muted)' }}>
                    <span>Вопрос {currentQIndex + 1} из {total}</span>
                    <span>{Math.round(progress)}%</span>
                </div>
                <div style={{ height: '10px', background: '#fde8e8', borderRadius: '5px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${progress}%`, background: 'linear-gradient(90deg, #ff6b6b, #ff8e8e)', transition: 'width 0.3s ease' }} />
                </div>
            </div>

            <div style={{ flex: 1, background: 'var(--color-card)', borderRadius: '24px', padding: '32px', border: '2px solid #fde8e8', boxShadow: '0 10px 40px rgba(0,0,0,0.05)' }}>
                <h2 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '24px', lineHeight: '1.4' }}>
                    {question.text}
                </h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {(question.options || []).map(option => {
                        const isSelected = answers[question.id] === option.id;
                        return (
                            <div
                                key={option.id}
                                onClick={() => handleOptionSelect(question.id, option.id)}
                                style={{
                                    padding: '16px 20px', borderRadius: '16px',
                                    border: `2px solid ${isSelected ? '#ff6b6b' : 'var(--color-border)'}`,
                                    background: isSelected ? '#fff5f5' : 'white',
                                    cursor: 'pointer', transition: 'all 0.2s',
                                    display: 'flex', alignItems: 'center', gap: '12px', fontSize: '16px'
                                }}
                            >
                                <div style={{
                                    width: '24px', height: '24px', borderRadius: '50%',
                                    border: `2px solid ${isSelected ? '#ff6b6b' : '#ccc'}`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                                }}>
                                    {isSelected && <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff6b6b' }} />}
                                </div>
                                {option.text}
                            </div>
                        );
                    })}
                </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px', gap: '16px' }}>
                <button
                    className="btn btn-ghost"
                    disabled={currentQIndex === 0}
                    onClick={() => setCurrentQIndex(p => p - 1)}
                    style={{ flex: 1 }}
                >
                    ← Назад
                </button>

                {isLast ? (
                    <button
                        onClick={handleFinishClick} // <-- ИЗМЕНЕНО ЗДЕСЬ (вызов модалки)
                        disabled={!isAnswered || submitting}
                        style={{
                            flex: 2, padding: '14px', borderRadius: '12px', border: 'none',
                            background: isAnswered && !submitting ? 'linear-gradient(135deg, #ff6b6b, #ff8e8e)' : '#e5e5e5',
                            color: isAnswered && !submitting ? 'white' : '#999',
                            fontSize: '16px', fontWeight: '700', cursor: isAnswered && !submitting ? 'pointer' : 'not-allowed',
                            boxShadow: isAnswered && !submitting ? '0 8px 20px rgba(255, 107, 107, 0.3)' : 'none'
                        }}
                    >
                        {submitting ? 'Отправка...' : 'Завершить тест ✓'}
                    </button>
                ) : (
                    <button
                        className="btn btn-primary"
                        disabled={!isAnswered}
                        onClick={() => setCurrentQIndex(p => p + 1)}
                        style={{ flex: 2 }}
                    >
                        Далее →
                    </button>
                )}
            </div>

            {/* НАША КРАСИВАЯ МОДАЛКА */}
            {isConfirmOpen && (
                <ConfirmModal
                    title="Завершение теста"
                    message="Вы уверены, что хотите завершить тест и отправить ответы? Изменить ответы после этого будет нельзя."
                    confirmText="Завершить"
                    cancelText="Вернуться"
                    isDanger={false} // false = фиолетовая кнопка (чтобы не пугать ученика красным цветом)
                    onConfirm={handleSubmitConfirm}
                    onCancel={() => setIsConfirmOpen(false)}
                />
            )}
        </div>
    );
}