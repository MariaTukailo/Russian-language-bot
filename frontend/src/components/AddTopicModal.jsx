import { useEffect, useRef, useState } from 'react'
import { createTopic, updateTopic, getTopicById } from '../api/topics'
import { getSectionsList } from '../api/sections'
import { getVideos, createVideo } from '../api/videos'
import { uploadImage } from '../api/files'

const getYouTubeId = (url) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
}

export default function AddTopicModal({ topic, onClose, onCreated }) {
    const [sections, setSections] = useState([])
    const [videos, setVideos] = useState([])

    const [sectionId, setSectionId] = useState(topic?.sectionId ? String(topic.sectionId) : '')
    const [title, setTitle] = useState(topic?.title || '')
    const [description, setDescription] = useState(topic?.description || '')
    const [videoId, setVideoId] = useState(topic?.videoId ? String(topic.videoId) : '')
    const [existingTests, setExistingTests] = useState(topic?.tests || [])

    const [conspectUrls, setConspectUrls] = useState(
        topic?.conspectUrls && topic.conspectUrls.length > 0 ? topic.conspectUrls : ['']
    )

    const [saving, setSaving] = useState(false)
    const [uploading, setUploading] = useState(false)
    const [error, setError] = useState(null)

    const fileInputRef = useRef(null)

    const [isAddingVideo, setIsAddingVideo] = useState(false)
    const [newVideoTitle, setNewVideoTitle] = useState('')
    const [newVideoUrl, setNewVideoUrl] = useState('')

    useEffect(() => {
        getSectionsList().then(setSections).catch(console.error)
        getVideos().then(setVideos).catch(console.error)
    }, [])

    useEffect(() => {
        if (topic?.sectionId) {
            setSectionId(String(topic.sectionId));
        }
        if (!topic?.id) return;

        getTopicById(topic.id)
            .then(fullTopic => {
                const resolvedSectionId = fullTopic.sectionId ?? fullTopic.section?.id ?? topic?.sectionId;
                if (resolvedSectionId) {
                    setSectionId(String(resolvedSectionId));
                }

                setTitle(fullTopic.title || '');
                setDescription(fullTopic.description || '');

                const vId = fullTopic.videoId ?? fullTopic.video?.id;
                setVideoId(vId ? String(vId) : '');

                if (fullTopic.conspectUrls && fullTopic.conspectUrls.length > 0) {
                    setConspectUrls(fullTopic.conspectUrls);
                } else if (fullTopic.conspectPages && fullTopic.conspectPages.length > 0) {
                    setConspectUrls(fullTopic.conspectPages.map(p => p.imageUrl || p.url).filter(Boolean));
                }

                if (fullTopic.tests) {
                    setExistingTests(fullTopic.tests);
                }
            })
            .catch(console.error);
    }, [topic?.id, topic?.sectionId])

    const selectedVideo = videos.find(v => String(v.id) === videoId)
    const ytId = getYouTubeId(selectedVideo?.url)

    const handleQuickAddVideo = () => {
        if (!newVideoTitle.trim() || !newVideoUrl.trim()) {
            alert("Заполните название и ссылку на видео");
            return;
        }
        createVideo({ title: newVideoTitle.trim(), url: newVideoUrl.trim(), description: '' })
            .then(createdVideo => {
                setVideos(prev => [...prev, createdVideo]);
                setVideoId(String(createdVideo.id));
                setIsAddingVideo(false);
                setNewVideoTitle('');
                setNewVideoUrl('');
            })
            .catch(err => {
                console.error(err);
                setError('Ошибка при добавлении видео');
            });
    }

    const handleUrlChange = (index, value) => {
        const newUrls = [...conspectUrls];
        newUrls[index] = value;
        setConspectUrls(newUrls);
    }

    const addUrlField = () => setConspectUrls(prev => [...prev, '']);

    const removeUrlField = (index) => {
        setConspectUrls(prev => {
            const newUrls = prev.filter((_, i) => i !== index);
            return newUrls.length > 0 ? newUrls : [''];
        });
    }

    const handleFileUpload = async (e) => {
        const files = Array.from(e.target.files || []);
        if (files.length === 0) return;

        setUploading(true);
        setError(null);
        try {
            const uploadedUrls = [];
            for (const file of files) {
                const url = await uploadImage(file);
                if (url) uploadedUrls.push(url);
            }
            const currentValidUrls = conspectUrls.filter(u => u.trim() !== '');
            setConspectUrls([...currentValidUrls, ...uploadedUrls]);
        } catch (err) {
            console.error(err);
            setError('Ошибка при загрузке картинок');
        } finally {
            setUploading(false);
            if (fileInputRef.current) fileInputRef.current.value = '';
        }
    }

    const handleSubmit = () => {
        setError(null);
        if (!sectionId) { setError('Выберите раздел'); return }
        if (!title.trim()) { setError('Введите название'); return }

        setSaving(true)
        const cleanUrls = conspectUrls.map(u => u.trim()).filter(u => u !== '')

        const payload = {
            title: title.trim(),
            description: description.trim() || null,
            videoId: videoId ? Number(videoId) : null,
            conspectUrls: cleanUrls,
            tests: existingTests
        }

        const promise = topic ? updateTopic(topic.id, payload) : createTopic(payload, Number(sectionId))

        promise
            .then(() => { setSaving(false); onCreated() })
            .catch(err => {
                console.error(err);
                setError('Ошибка сохранения');
                setSaving(false);
            })
    }

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>{topic ? 'Редактировать тему' : 'Добавить тему'}</h2>
                    <button type="button" className="modal-close" onClick={onClose}>×</button>
                </div>

                <div className="modal-body">
                    <label className="form-label">Раздел</label>
                    <select
                        className="form-input"
                        value={sectionId}
                        onChange={e => setSectionId(e.target.value)}
                        disabled={!!topic}
                    >
                        <option value="">— Выберите раздел —</option>
                        {sections.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
                    </select>

                    <label className="form-label">Название темы</label>
                    <input
                        className="form-input"
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                    />

                    <label className="form-label">Описание</label>
                    <textarea
                        className="form-input form-textarea"
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                    />

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 16, marginBottom: 8 }}>
                        <label className="form-label" style={{ margin: 0 }}>Видеоурок</label>
                        <button
                            type="button"
                            className="btn btn-ghost btn-sm"
                            onClick={() => setIsAddingVideo(!isAddingVideo)}
                        >
                            {isAddingVideo ? 'Отмена' : '+ Добавить видео'}
                        </button>
                    </div>

                    {isAddingVideo ? (
                        <div className="quick-create-box">
                            <input
                                className="form-input"
                                placeholder="Название видео"
                                value={newVideoTitle}
                                onChange={e => setNewVideoTitle(e.target.value)}
                            />
                            <input
                                className="form-input"
                                placeholder="Ссылка на YouTube"
                                value={newVideoUrl}
                                onChange={e => setNewVideoUrl(e.target.value)}
                                style={{ marginTop: 8 }}
                            />
                            <button
                                type="button"
                                className="btn btn-primary btn-sm"
                                onClick={handleQuickAddVideo}
                                style={{ marginTop: 8 }}
                            >
                                Сохранить видео
                            </button>
                        </div>
                    ) : (
                        <select
                            className="form-input"
                            value={videoId}
                            onChange={e => setVideoId(e.target.value)}
                        >
                            <option value="">— не выбрано —</option>
                            {videos.map(v => <option key={v.id} value={v.id}>{v.title}</option>)}
                        </select>
                    )}

                    {ytId && !isAddingVideo && (
                        <div className="video-preview-box">
                            <img src={`https://i.ytimg.com/vi/${ytId}/mqdefault.jpg`} alt="Превью видео" />
                        </div>
                    )}

                    <div style={{ marginTop: 24, marginBottom: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <label className="form-label" style={{ margin: 0 }}>Конспект (страницы)</label>
                        <div style={{ display: 'flex', gap: 8 }}>
                            <input
                                type="file"
                                multiple
                                accept="image/*"
                                ref={fileInputRef}
                                style={{ display: 'none' }}
                                onChange={handleFileUpload}
                            />
                            <button
                                type="button"
                                className="btn btn-ghost btn-sm"
                                onClick={() => fileInputRef.current?.click()}
                                disabled={uploading}
                            >
                                {uploading ? 'Загрузка...' : '📁 Загрузить фото'}
                            </button>
                            <button
                                type="button"
                                className="btn btn-ghost btn-sm"
                                onClick={addUrlField}
                            >
                                + Ссылка
                            </button>
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                        {conspectUrls.map((url, idx) => (
                            <div
                                key={idx}
                                style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: 6,
                                    padding: 10,
                                    border: '1px solid var(--color-border)',
                                    borderRadius: 12
                                }}
                            >
                                <div style={{ display: 'flex', gap: 8 }}>
                                    <input
                                        className="form-input"
                                        placeholder="Ссылка на изображение..."
                                        value={url}
                                        onChange={e => handleUrlChange(idx, e.target.value)}
                                        style={{ margin: 0 }}
                                    />
                                    <button
                                        type="button"
                                        className="btn btn-danger btn-sm"
                                        onClick={() => removeUrlField(idx)}
                                    >
                                        ×
                                    </button>
                                </div>

                                {url.trim() && (
                                    <img
                                        src={url}
                                        alt={`Страница ${idx + 1}`}
                                        style={{ maxHeight: 120, objectFit: 'contain', borderRadius: 8, alignSelf: 'flex-start' }}
                                    />
                                )}
                            </div>
                        ))}
                    </div>

                    {error && (
                        <p style={{ color: 'var(--color-danger)', marginTop: 12 }}>
                            {error}
                        </p>
                    )}
                </div>

                <div className="modal-footer">
                    <button
                        type="button"
                        className="btn btn-ghost"
                        onClick={onClose}
                        disabled={saving || uploading}
                    >
                        Отмена
                    </button>
                    <button
                        type="button"
                        className="btn btn-primary"
                        onClick={handleSubmit}
                        disabled={saving || uploading}
                    >
                        {saving ? 'Сохранение...' : 'Сохранить'}
                    </button>
                </div>
            </div>
        </div>
    )
}