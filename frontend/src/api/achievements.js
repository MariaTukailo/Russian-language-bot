import axios from 'axios';
const BASE = '/api/achievements';

export const getUserAchievements = (userId) =>
    axios.get(`${BASE}/user/${userId}`).then(res => res.data);