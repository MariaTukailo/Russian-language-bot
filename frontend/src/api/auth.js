import axios from 'axios';

const BASE = '/api/auth';

export const loginTelegram = (telegramId, username) => {
    return axios.post(`${BASE}/telegram`, { telegramId, username })
        .then(res => res.data);
};