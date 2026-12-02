import { useEffect, useState } from 'react'
import axios from 'axios'

export default function UserDetailsModal({ user, onClose }) {
    const [achievements, setAchievements] = useState([])
    const [history, setHistory] = useState([])
    const [loading, setLoading] = useState(true)
    const [expandedId, setExpandedId] = useState(null)

    useEffect(() => {
        Promise.all([
            axios.get(`/api/achievements/user/${user.id}`).then(res => res.data).catch(() => []),
            axios.get(`/api/history/user/${user.id}`)
                .then(res => res.data)
                .then(list => Promise.all(
                    list.map(h => axios.get(`/api/history/${h.id}`).then(r => r.data).catch(() => h))
                ))
                .catch(() => [])
        ]).then(([achievData, histData]) => {
            setAchievements(achievData)
            setHistory(histData)
            setLoading(false)
        })
    }, [user.id])

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal modal-large" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>Профиль: {user.username}</h2>
                    <button className="modal-close" onClick={onClose}>×</button>
                </div>
                <div className="modal-body">
                    <div className="user-stats-row">
                        <div className="user-stat-box">
                            <span>ID в Telegram</span>
                            <strong>{user.telegramId}</strong>
                        </div>
                        <div className="user-stat-box">
                            <span>Монеты</span>
                            <strong>🪙 {user.coins}</strong>
                        </div>
                        <div className="user-stat-box">
                            <span>В системе с</span>
                            <strong>{new Date(user.createdAt).toLocaleDateString('ru-RU')}</strong>
                        </div>
                    </div>

                    {loading ? <p>Загрузка данных...</p> : (
                        <>
                            <hr className="divider" />
                            <h3>Достижения ({achievements.length})</h3>
                            <div className="user-achievements">
                                {achievements.length === 0 && <p className="empty">Пока нет достижений</p>}
                                {achievements.map(a => (
                                    <span key={a.id} className="badge badge-outline" style={{ padding: '6px 12px' }}>
                                        🏆 {a.name || a.title}
                                    </span>
                                ))}
                            </div>

                            <hr className="divider" />
                            <h3>Пройденные тесты ({history.length})</h3>
                            <div className="user-history-list">
                                {history.length === 0 && <p className="empty">Тесты еще не проходил</p>}
                                {history.map(h => {
                                    const correct = h.correctAnswers ?? 0
                                    const total = h.totalQuestions ?? 0
                                    const pct = total > 0 ? Math.round((correct / total) * 100) : 0
                                    const color = pct >= 80 ? '#26c281' : pct >= 50 ? '#ffb84d' : '#ff6b6b'
                                    const isExpanded = expandedId === h.id

                                    return (
                                        <div key={h.id} style={{ border: '1px solid var(--color-border)', borderRadius: 12, marginBottom: 8, overflow: 'hidden' }}>
                                            <div
                                                className="history-item"
                                                onClick={() => setExpandedId(isExpanded ? null : h.id)}
                                                style={{ cursor: 'pointer', margin: 0, border: 'none' }}
                                            >
                                                <div>
                                                    <div className="history-title">{h.testTitle || 'Тест'}</div>
                                                    <div className="history-date">
                                                        {h.completedAt ? new Date(h.completedAt).toLocaleString('ru-RU') : '—'}
                                                    </div>
                                                </div>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                                    <span style={{ fontWeight: 700, color }}>
                                                        {correct} / {total} ({pct}%)
                                                    </span>
                                                    <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
                                                        {isExpanded ? '▲' : '▼'}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Разбор ответов ученика по клику */}
                                            {isExpanded && h.answers && (
                                                <div style={{ padding: '12px 16px', background: 'var(--color-bg)', borderTop: '1px solid var(--color-border)', display: 'flex', flexDirection: 'column', gap: 8 }}>
                                                    {h.answers.map((ans, i) => (
                                                        <div key={i} style={{ fontSize: 13, padding: '8px 10px', borderRadius: 8, background: 'var(--color-card)', borderLeft: `3px solid ${ans.correct ? '#26c281' : '#ff6b6b'}` }}>
                                                            <div style={{ fontWeight: 600, marginBottom: 4 }}>
                                                                {i + 1}. {ans.questionText} {ans.correct ? '✅' : '❌'}
                                                            </div>
                                                            <div style={{ color: ans.correct ? '#1e9e68' : '#d94848' }}>
                                                                Ответ ученика: <strong>{ans.selectedText || 'Нет ответа'}</strong>
                                                            </div>
                                                            {!ans.correct && ans.correctText && (
                                                                <div style={{ color: '#1e9e68' }}>
                                                                    Правильно: <strong>{ans.correctText}</strong>
                                                                </div>
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    )
                                })}
                            </div>
                        </>
                    )}
                </div>
                <div className="modal-footer">
                    <button className="btn btn-ghost" onClick={onClose}>Закрыть</button>
                </div>
            </div>
        </div>
    )
}
