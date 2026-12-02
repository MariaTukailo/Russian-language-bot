import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import AdminLayout from './components/Layout/AdminLayout'
import StudentLayout from './components/Layout/StudentLayout'

// Админка
import Dashboard from './pages/admin/Dashboard'
import Sections from './pages/admin/Sections'
import SectionDetail from './pages/admin/SectionDetail'
import Topics from './pages/admin/Topics'
import TopicDetail from './pages/admin/TopicDetail'
import Tests from './pages/admin/Tests'
import Users from './pages/admin/Users'
import Statistics from './pages/admin/Statistics'
import Settings from './pages/admin/Settings'

// Авторизация
import Login from './pages/auth/Login'

// Ученик
import Map from './pages/student/Map'
import Profile from './pages/student/Profile'
import VideoPage from './pages/student/VideoPage'
import ConspectPage from './pages/student/ConspectPage'

// !!! ТЕСТЫ УЧЕНИКА !!!
import TopicTests from './pages/student/TopicTests'
import TestTaking from './pages/student/TestTaking'
import TestResult from './pages/student/TestResult'


import Achievements from './pages/student/Achievements'
import History from './pages/student/History'
import HistoryDetail from './pages/student/HistoryDetail'

function App() {
    return (
        <HashRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/login" replace />} />
                <Route path="/login" element={<Login />} />

                {/* АДМИНКА */}
                <Route path="/admin" element={<AdminLayout />}>
                    <Route index element={<Dashboard />} />
                    <Route path="sections" element={<Sections />} />
                    <Route path="sections/:id" element={<SectionDetail />} />
                    <Route path="topics" element={<Topics />} />
                    <Route path="topics/:id" element={<TopicDetail />} />
                    <Route path="tests" element={<Tests />} />
                    <Route path="users" element={<Users />} />
                    <Route path="statistics" element={<Statistics />} />
                    <Route path="settings" element={<Settings />} />
                    {/* Сюда роуты ученика добавлять НЕ НУЖНО */}
                </Route>

                {/* УЧЕНИК */}
                <Route path="/" element={<StudentLayout />}>
                    <Route path="map" element={<Map />} />
                    <Route path="profile" element={<Profile />} />
                    <Route path="topic/:id/video" element={<VideoPage />} />
                    <Route path="topic/:id/conspect" element={<ConspectPage />} />

                    {/* !!! ВОТ ЗДЕСЬ ИМ БЫЛО МЕСТО !!! */}
                    <Route path="topic/:id/tests" element={<TopicTests />} />
                    <Route path="test/:id/take" element={<TestTaking />} />
                    <Route path="test/:id/result" element={<TestResult />} />
                    <Route path="achievements" element={<Achievements />} />
                    <Route path="history" element={<History />} />
                    <Route path="history/:id" element={<HistoryDetail />} />
                </Route>
            </Routes>
        </HashRouter>
    )
}

export default App