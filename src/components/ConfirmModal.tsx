
import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

interface ConfirmModalProps {
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
    onCancel: () => void;
    confirmText?: string;
    cancelText?: string;
    variant?: 'danger' | 'primary';
}

const ConfirmModal = ({
    isOpen,
    title,
    message,
    onConfirm,
    onCancel,
    confirmText = 'Confirmar',
    cancelText = 'Cancelar',
    variant = 'primary'
}: ConfirmModalProps) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-[100] flex items-center justify-center p-4">
            <div className="neu-panel w-full max-w-sm animate-in fade-in zoom-in duration-200 overflow-hidden">
                <div className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                        <div className={`neu-btn h-11 w-11 rounded-full flex items-center justify-center ${variant === 'danger' ? 'text-red-500' : 'text-[#29b0ff]'}`}>
                            <AlertTriangle size={20} />
                        </div>
                        <h3 className="text-lg font-bold text-text-light dark:text-white">{title}</h3>
                    </div>

                    <p className="text-sm text-text-secondary-light dark:text-[#8e98a6] leading-relaxed mb-7">
                        {message}
                    </p>

                    <div className="flex gap-3">
                        <button
                            onClick={onCancel}
                            className="neu-btn flex-1 py-3 px-4 rounded-full font-bold text-xs text-text-light dark:text-white"
                        >
                            {cancelText}
                        </button>
                        <button
                            onClick={onConfirm}
                            className={`flex-1 py-3 px-4 rounded-full font-bold text-xs text-white transition-all ${variant === 'danger' ? 'bg-red-600 hover:bg-red-700 shadow-lg' : 'neu-btn-blue'
                                }`}
                        >
                            {confirmText}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ConfirmModal;
