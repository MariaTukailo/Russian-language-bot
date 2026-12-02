export default function ConfirmModal({
                                         title,
                                         message,
                                         onConfirm,
                                         onCancel,
                                         confirmText = "Удалить", // По умолчанию "Удалить"
                                         cancelText = "Отмена",   // По умолчанию "Отмена"
                                         isDanger = true          // По умолчанию кнопка красная
                                     }) {
    return (
        <div className="modal-overlay" onClick={onCancel}>
            <div className="modal modal-sm" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>{title || 'Подтверждение'}</h2>
                    <button className="modal-close" onClick={onCancel}>×</button>
                </div>
                <div className="modal-body">
                    <p style={{ margin: 0, fontSize: '15px', lineHeight: '1.5' }}>{message}</p>
                </div>
                <div className="modal-footer">
                    <button className="btn btn-ghost" onClick={onCancel}>{cancelText}</button>

                    {/* Если isDanger=true - кнопка красная, если false - фиолетовая */}
                    <button
                        className={`btn ${isDanger ? 'btn-danger' : 'btn-primary'}`}
                        onClick={onConfirm}
                    >
                        {confirmText}
                    </button>
                </div>
            </div>
        </div>
    )
}