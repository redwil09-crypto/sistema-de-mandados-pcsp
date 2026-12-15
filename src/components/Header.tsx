
import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ChevronLeft, Home } from 'lucide-react';

interface HeaderProps {
    title: string;
    back?: boolean;
    onBack?: () => void;
    action?: React.ReactNode;
    showHome?: boolean;
}

const Header = ({ title, back = false, onBack, action, showHome = false }: HeaderProps) => {
    const navigate = useNavigate();

    const handleBack = () => {
        if (onBack) {
            onBack();
        } else {
            navigate(-1);
        }
    };

    return (
        <header className="sticky top-0 z-40 px-2 pt-2 pb-1">
            <div className="neu-panel !rounded-[24px] flex items-center justify-between px-4 py-3 max-w-7xl mx-auto">
                <div className="flex items-center gap-3 overflow-hidden">
                    {back && (
                        <button
                            onClick={handleBack}
                            type="button"
                            className="neu-btn h-10 w-10 rounded-full flex items-center justify-center text-text-light dark:text-[#b8c2ce] shrink-0"
                            title="Voltar"
                        >
                            <ChevronLeft size={18} />
                        </button>
                    )}

                    <div className="flex flex-col">
                        <h1 className="font-display font-bold text-base md:text-lg leading-none text-text-light dark:text-white tracking-tight">
                            {title}
                        </h1>
                        <div className="h-0.5 w-8 bg-gradient-to-r from-[#29b0ff] to-transparent mt-1.5 opacity-80"></div>
                    </div>
                </div>

                <div className="flex items-center gap-2.5">
                    {showHome && (
                        <Link
                            to="/"
                            className="neu-btn h-10 w-10 rounded-full flex items-center justify-center text-text-light dark:text-[#b8c2ce] hover:text-[#29b0ff]"
                            title="Início"
                        >
                            <Home size={17} />
                        </Link>
                    )}
                    {action}
                </div>
            </div>
        </header>
    );
};

export default Header;
