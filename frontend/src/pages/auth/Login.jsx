import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginTelegram } from '../../api/auth';
import './Login.css';

export default function Login() {
    const [telegramId, setTelegramId] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        if (!telegramId.trim()) return;

        setLoading(true);

        loginTelegram(Number(telegramId), "User")
            .then(data => {
                localStorage.setItem('currentUser', JSON.stringify(data.user));

                // Проверяем роль, которую вернул бэкенд
                if (data.user.role === 'ADMIN') {
                    navigate('/admin');
                } else {
                    navigate('/map');
                }
            })
            .catch(err => {
                console.error(err);
                alert('Ошибка входа. Проверь бэкенд.');
                setLoading(false);
            });
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <h2 className="login-title">Вход</h2>
                <p className="login-subtitle">
                    Введите ваш Telegram ID.
                </p>

                <form onSubmit={handleLogin} className="login-form">
                    <input
                        className="login-input"
                        placeholder="Telegram ID (например, 850118)"
                        value={telegramId}
                        onChange={e => setTelegramId(e.target.value)}
                        type="number"
                        required
                    />
                    <button
                        type="submit"
                        className="login-button"
                        disabled={loading}
                    >
                        {loading ? 'Загрузка...' : 'Войти'}
                    </button>
                </form>
            </div>
        </div>
    );
}