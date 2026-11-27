import axios from 'axios';
const BASE = '/api/history';

export const getUserHistory = (userId) =>
    axios.get(`${BASE}/user/${userId}`).then(res => res.data);

export const getHistoryDetails = (id) =>
    axios.get(`${BASE}/${id}`).then(res => res.data);