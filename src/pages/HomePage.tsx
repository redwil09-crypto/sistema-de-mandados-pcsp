import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Search,
    Sun,
    Moon,
    Bell,
    Gavel,
    Baby,
    Plus,
    Route as RouteIcon,
    MapPin,
    Bot,
} from 'lucide-react';
import { useWarrants } from '../contexts/WarrantContext';

interface HomePageProps {
    isDark: boolean;
    toggleTheme: () => void;
    onToggleNotifications?: () => void;
    hasNotifications?: boolean;
}

const HomePage: React.FC<HomePageProps> = ({
    isDark,
    toggleTheme,
    onToggleNotifications,
    hasNotifications,
}) => {
    const navigate = useNavigate();
    const {
        warrants,
        prisonWarrants,
        searchWarrants,
        priorityWarrants,
        routeWarrants,
    } = useWarrants();

    const [searchQuery, setSearchQuery] = useState('');

    const openCount = useMemo(() => {
        return warrants.filter(w => (w.status || '').toUpperCase().trim() === 'EM ABERTO').length;
    }, [warrants]);

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        navigate(`/advanced-search?q=${encodeURIComponent(searchQuery.trim())}`);
    };

    return (
        <div className="min-h-[calc(100vh-2rem)] py-4 md:py-8 px-1 md:px-6 max-w-[1040px] mx-auto flex flex-col justify-center">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 xl:gap-8 items-stretch">
                {/* =========================================================
                    PAINEL 1 — HERO DIG JACAREÍ + BUSCA + BOTÃO NOVO REGISTRO
                   ========================================================= */}
                <section className="neu-panel p-7 md:p-9 flex flex-col justify-between min-h-[560px]">
                    {/* Top icons */}
                    <div className="flex items-center justify-between">
                        <button
                            onClick={toggleTheme}
                            aria-label="Alternar tema"
                            className="neu-btn h-11 w-11 rounded-full flex items-center justify-center text-slate-600 dark:text-[#8e98a6]"
                        >
                            {isDark ? <Sun size={18} /> : <Moon size={18} />}
                        </button>

                        <button
                            onClick={() => onToggleNotifications?.()}
                            aria-label="Notificações"
                            className="neu-btn h-11 w-11 rounded-full flex items-center justify-center text-slate-600 dark:text-[#8e98a6] relative"
                        >
                            <Bell size={18} />
                            {hasNotifications && (
                                <span className="absolute top-2.5 right-2.5 h-2.5 w-2.5 rounded-full bg-red-500 shadow-[0_0_8px_#ef4444]" />
                            )}
                        </button>
                    </div>

                    {/* Monumental Count + Brasão */}
                    <div className="text-center my-4 space-y-1.5">
                        <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-slate-500 dark:text-[#7f8997]">
                            DIG Jacareí
                        </p>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                            Capturas
                        </h1>

                        <div className="pt-3 flex items-baseline justify-center gap-2">
                            <span className="text-[84px] md:text-[92px] leading-none font-extralight tracking-tight text-slate-900 dark:text-white tabular-nums">
                                {openCount}
                            </span>
                            <span className="text-sm font-medium text-slate-500 dark:text-[#7f8997]">
                                em aberto
                            </span>
                        </div>

                        <div className="pt-2 flex justify-center">
                            <img
                                src="./brasao_pcsp_nova.png"
                                alt="Brasão PCSP"
                                className="h-20 w-auto object-contain opacity-85 drop-shadow-[0_12px_20px_rgba(0,0,0,0.45)]"
                                onError={e => {
                                    (e.currentTarget as HTMLImageElement).style.display = 'none';
                                }}
                            />
                        </div>
                    </div>

                    {/* Clean Original Search Input */}
                    <form onSubmit={handleSearchSubmit} className="w-full my-3">
                        <div className="relative">
                            <Search
                                size={16}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-[#7f8997]"
                            />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={e => setSearchQuery(e.target.value)}
                                placeholder="Buscar nome, RG, processo..."
                                className="neu-inset w-full rounded-full py-3 pl-11 pr-4 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-[#66707d] focus:outline-none"
                            />
                        </div>
                    </form>

                    {/* Primary Glowing Blue Button -> Novo Registro */}
                    <div className="flex flex-col items-center gap-2.5 pt-2">
                        <button
                            onClick={() => navigate('/new-warrant')}
                            className="neu-btn-blue h-[72px] w-[72px] rounded-full flex items-center justify-center"
                            title="Registrar novo mandado"
                        >
                            <Plus size={30} strokeWidth={2.4} />
                        </button>
                        <span className="text-xs font-semibold text-slate-700 dark:text-white/90">
                            Novo Registro
                        </span>
                    </div>
                </section>

                {/* =========================================================
                    PAINEL 2 — OS 4 ESSENCIAIS + MODO PATRULHA ORIGINAL
                   ========================================================= */}
                <section className="neu-panel p-7 md:p-9 flex flex-col justify-between min-h-[560px] gap-6">
                    {/* Clean Status Strip */}
                    <div>
                        <p className="text-xs font-semibold text-slate-700 dark:text-white/90 mb-3.5">
                            Resumo
                        </p>
                        <div className="grid grid-cols-3 gap-3">
                            <div>
                                <div className="text-[11px] text-slate-500 dark:text-[#7f8997]">Prisão</div>
                                <div className="text-xl font-bold text-slate-900 dark:text-white mt-0.5 tabular-nums">
                                    {prisonWarrants.length}
                                </div>
                            </div>
                            <div>
                                <div className="text-[11px] text-slate-500 dark:text-[#7f8997]">Menores</div>
                                <div className="text-xl font-bold text-slate-900 dark:text-white mt-0.5 tabular-nums">
                                    {searchWarrants.length}
                                </div>
                            </div>
                            <button
                                onClick={() => navigate('/priority-list')}
                                className="text-left group"
                            >
                                <div className="text-[11px] text-slate-600 dark:text-[#7f8997] group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                                    Prioridades
                                </div>
                                <div className="text-xl font-bold text-red-600 dark:text-red-400 mt-0.5 tabular-nums">
                                    {priorityWarrants.length}
                                </div>
                            </button>
                        </div>
                    </div>

                    {/* 4 Essential Square Cards — Azul, Vermelho, Verde-Limão e Cinza/Azul */}
                    <div>
                        <p className="text-xs font-semibold text-slate-700 dark:text-white/90 mb-3.5">
                            Acesso rápido
                        </p>
                        <div className="grid grid-cols-2 gap-4">
                            <button
                                onClick={() => navigate('/warrant-list')}
                                className="neu-card p-5 text-left flex flex-col justify-between h-32 border-l-4 border-l-blue-600 dark:border-l-[#29b0ff]"
                                style={{ backgroundImage: 'linear-gradient(145deg, rgba(37,99,235,0.12), transparent 70%)' }}
                            >
                                <div className="neu-btn h-10 w-10 rounded-full flex items-center justify-center text-blue-700 dark:text-[#29b0ff]">
                                    <Gavel size={18} />
                                </div>
                                <div>
                                    <div className="text-sm font-bold text-[#14171c] dark:text-white">
                                        Mandados
                                    </div>
                                    <div className="text-xs text-[#383c38] dark:text-[#8c96a4] mt-0.5">
                                        {prisonWarrants.length} registros
                                    </div>
                                </div>
                            </button>

                            <button
                                onClick={() => navigate('/minor-search')}
                                className="neu-card p-5 text-left flex flex-col justify-between h-32 border-l-4 border-l-red-600 dark:border-l-red-500"
                                style={{ backgroundImage: 'linear-gradient(145deg, rgba(220,38,38,0.12), transparent 70%)' }}
                            >
                                <div className="neu-btn h-10 w-10 rounded-full flex items-center justify-center text-red-700 dark:text-red-400">
                                    <Baby size={18} />
                                </div>
                                <div>
                                    <div className="text-sm font-bold text-[#14171c] dark:text-white">
                                        Menores
                                    </div>
                                    <div className="text-xs text-[#383c38] dark:text-[#8c96a4] mt-0.5">
                                        {searchWarrants.length} buscas
                                    </div>
                                </div>
                            </button>

                            <button
                                onClick={() => navigate('/route-planner')}
                                className="neu-card p-5 text-left flex flex-col justify-between h-32 border-l-4 border-l-lime-600 dark:border-l-lime-400"
                                style={{ backgroundImage: 'linear-gradient(145deg, rgba(132,204,22,0.16), transparent 70%)' }}
                            >
                                <div className="neu-btn h-10 w-10 rounded-full flex items-center justify-center text-lime-800 dark:text-lime-400">
                                    <RouteIcon size={18} />
                                </div>
                                <div>
                                    <div className="text-sm font-bold text-[#14171c] dark:text-white">
                                        Roteiro
                                    </div>
                                    <div className="text-xs text-[#383c38] dark:text-[#8c96a4] mt-0.5">
                                        {routeWarrants.length} na rota
                                    </div>
                                </div>
                            </button>

                            <button
                                onClick={() => navigate('/map')}
                                className="neu-card p-5 text-left flex flex-col justify-between h-32 border-l-4 border-l-amber-700 dark:border-l-amber-300"
                                style={{ backgroundImage: 'linear-gradient(145deg, rgba(217,178,118,0.22), transparent 70%)' }}
                            >
                                <div className="neu-btn h-10 w-10 rounded-full flex items-center justify-center text-amber-900 dark:text-amber-300">
                                    <MapPin size={18} />
                                </div>
                                <div>
                                    <div className="text-sm font-bold text-[#14171c] dark:text-white">
                                        Mapa
                                    </div>
                                    <div className="text-xs text-[#383c38] dark:text-[#8c96a4] mt-0.5">
                                        Operacional
                                    </div>
                                </div>
                            </button>
                        </div>
                    </div>

                    {/* Bottom Elevated Sheet — Extração de Mandados */}
                    <button
                        type="button"
                        onClick={() => navigate('/ai-assistant?tab=extraction')}
                        className="neu-sheet p-5 pt-3.5 mt-auto w-full text-left transition-all hover:scale-[1.01] group"
                    >
                        <div className="w-10 h-1 rounded-full bg-black/15 dark:bg-white/15 mx-auto mb-3.5" />
                        <div className="flex items-center justify-between gap-3">
                            <div>
                                <div className="text-sm font-bold text-[#1f242b] dark:text-white group-hover:text-[#29b0ff] transition-colors">
                                    Extração de Mandados
                                </div>
                                <div className="text-xs text-[#595e58] dark:text-[#7f8997] mt-0.5">
                                    Extrair dados de PDF automaticamente
                                </div>
                            </div>
                            <span className="neu-btn-blue h-12 w-12 rounded-full flex items-center justify-center shrink-0">
                                <Bot size={20} />
                            </span>
                        </div>
                    </button>
                </section>
            </div>
        </div>
    );
};

export default HomePage;
