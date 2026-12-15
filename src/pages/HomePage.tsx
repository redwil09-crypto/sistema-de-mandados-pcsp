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
    History,
    ChevronRight,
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

    const recentWarrants = useMemo(() => {
        return [...warrants]
            .sort((a, b) => {
                const dateA = a.updatedAt || a.createdAt || '';
                const dateB = b.updatedAt || b.createdAt || '';
                return dateB.localeCompare(dateA);
            })
            .slice(0, 6);
    }, [warrants]);

    const formatActivityTime = (iso?: string) => {
        if (!iso) return '';
        const d = new Date(iso);
        if (isNaN(d.getTime())) return '';
        return d.toLocaleString('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        navigate(`/advanced-search?q=${encodeURIComponent(searchQuery.trim())}`);
    };

    return (
        <div className="min-h-[calc(100vh-2rem)] py-1 md:py-2 px-1 md:px-4 max-w-[1440px] mx-auto flex flex-col justify-center">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 xl:gap-5 items-stretch">
                {/* =========================================================
                    PAINEL 1 — HERO DIG JACAREÍ + BUSCA + BOTÃO NOVO REGISTRO
                   ========================================================= */}
                <section className="neu-panel p-5 md:p-6 flex flex-col justify-between gap-3">
                    {/* Top icons */}
                    <div className="flex items-center justify-between">
                        <button
                            onClick={toggleTheme}
                            aria-label="Alternar tema"
                            className="neu-btn h-9 w-9 rounded-full flex items-center justify-center text-slate-600 dark:text-[#8e98a6]"
                        >
                            {isDark ? <Sun size={16} /> : <Moon size={16} />}
                        </button>

                        <button
                            onClick={() => onToggleNotifications?.()}
                            aria-label="Notificações"
                            className="neu-btn h-9 w-9 rounded-full flex items-center justify-center text-slate-600 dark:text-[#8e98a6] relative"
                        >
                            <Bell size={16} />
                            {hasNotifications && (
                                <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500 shadow-[0_0_8px_#ef4444]" />
                            )}
                        </button>
                    </div>

                    {/* Monumental Count + Brasão */}
                    <div className="text-center space-y-1">
                        <p className="text-[10px] font-semibold tracking-[0.24em] uppercase text-slate-500 dark:text-[#7f8997]">
                            DIG Jacareí
                        </p>
                        <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                            Capturas
                        </h1>

                        <div className="pt-1 flex items-center justify-center gap-4">
                            <div className="flex items-baseline gap-2">
                                <span className="text-[64px] md:text-[72px] leading-none font-extralight tracking-tight text-slate-900 dark:text-white tabular-nums">
                                    {openCount}
                                </span>
                                <span className="text-xs font-medium text-slate-500 dark:text-[#7f8997]">
                                    em aberto
                                </span>
                            </div>
                            <img
                                src="./brasao_pcsp_nova.png"
                                alt="Brasão PCSP"
                                className="h-14 w-auto object-contain opacity-90 drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]"
                                onError={e => {
                                    (e.currentTarget as HTMLImageElement).style.display = 'none';
                                }}
                            />
                        </div>
                    </div>

                    {/* Clean Original Search Input */}
                    <form onSubmit={handleSearchSubmit} className="w-full my-1">
                        <div className="relative">
                            <Search
                                size={15}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-[#7f8997]"
                            />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={e => setSearchQuery(e.target.value)}
                                placeholder="Buscar nome, RG, processo..."
                                className="neu-inset w-full rounded-full py-2.5 pl-11 pr-4 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-[#66707d] focus:outline-none"
                            />
                        </div>
                    </form>

                    {/* Primary Glowing Blue Button -> Novo Registro */}
                    <div className="flex flex-col items-center gap-1.5 pt-1">
                        <button
                            onClick={() => navigate('/new-warrant')}
                            className="neu-btn-blue h-[58px] w-[58px] rounded-full flex items-center justify-center"
                            title="Registrar novo mandado"
                        >
                            <Plus size={26} strokeWidth={2.4} />
                        </button>
                        <span className="text-xs font-semibold text-slate-700 dark:text-white/90">
                            Novo Registro
                        </span>
                    </div>
                </section>

                {/* =========================================================
                    PAINEL 2 — OS 4 ESSENCIAIS + EXTRAÇÃO DE MANDADOS
                   ========================================================= */}
                <section className="neu-panel p-5 md:p-6 flex flex-col justify-between gap-4">
                    {/* Clean Status Strip */}
                    <div>
                        <p className="text-[11px] font-semibold text-slate-700 dark:text-white/90 mb-2">
                            Resumo
                        </p>
                        <div className="grid grid-cols-3 gap-3">
                            <div>
                                <div className="text-[11px] text-slate-500 dark:text-[#7f8997]">Prisão</div>
                                <div className="text-lg font-bold text-slate-900 dark:text-white tabular-nums">
                                    {prisonWarrants.length}
                                </div>
                            </div>
                            <div>
                                <div className="text-[11px] text-slate-500 dark:text-[#7f8997]">Menores</div>
                                <div className="text-lg font-bold text-slate-900 dark:text-white tabular-nums">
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
                                <div className="text-lg font-bold text-red-600 dark:text-red-400 tabular-nums">
                                    {priorityWarrants.length}
                                </div>
                            </button>
                        </div>
                    </div>

                    {/* 4 Essential Square Cards — Azul, Vermelho, Verde-Limão e Bege */}
                    <div>
                        <p className="text-[11px] font-semibold text-slate-700 dark:text-white/90 mb-2">
                            Acesso rápido
                        </p>
                        <div className="grid grid-cols-2 gap-3">
                            <button
                                onClick={() => navigate('/warrant-list')}
                                className="neu-card p-3.5 text-left flex items-center gap-3 h-[76px] border-l-4 border-l-blue-600 dark:border-l-[#29b0ff]"
                                style={{ backgroundImage: 'linear-gradient(145deg, rgba(37,99,235,0.12), transparent 70%)' }}
                            >
                                <div className="neu-btn h-10 w-10 rounded-full flex items-center justify-center text-blue-700 dark:text-[#29b0ff] shrink-0">
                                    <Gavel size={17} />
                                </div>
                                <div className="min-w-0">
                                    <div className="text-sm font-bold text-[#14171c] dark:text-white truncate">
                                        Mandados
                                    </div>
                                    <div className="text-[11px] text-[#383c38] dark:text-[#8c96a4]">
                                        {prisonWarrants.length} registros
                                    </div>
                                </div>
                            </button>

                            <button
                                onClick={() => navigate('/minor-search')}
                                className="neu-card p-3.5 text-left flex items-center gap-3 h-[76px] border-l-4 border-l-red-600 dark:border-l-red-500"
                                style={{ backgroundImage: 'linear-gradient(145deg, rgba(220,38,38,0.12), transparent 70%)' }}
                            >
                                <div className="neu-btn h-10 w-10 rounded-full flex items-center justify-center text-red-700 dark:text-red-400 shrink-0">
                                    <Baby size={17} />
                                </div>
                                <div className="min-w-0">
                                    <div className="text-sm font-bold text-[#14171c] dark:text-white truncate">
                                        Menores
                                    </div>
                                    <div className="text-[11px] text-[#383c38] dark:text-[#8c96a4]">
                                        {searchWarrants.length} buscas
                                    </div>
                                </div>
                            </button>

                            <button
                                onClick={() => navigate('/route-planner')}
                                className="neu-card p-3.5 text-left flex items-center gap-3 h-[76px] border-l-4 border-l-lime-600 dark:border-l-lime-400"
                                style={{ backgroundImage: 'linear-gradient(145deg, rgba(132,204,22,0.16), transparent 70%)' }}
                            >
                                <div className="neu-btn h-10 w-10 rounded-full flex items-center justify-center text-lime-800 dark:text-lime-400 shrink-0">
                                    <RouteIcon size={17} />
                                </div>
                                <div className="min-w-0">
                                    <div className="text-sm font-bold text-[#14171c] dark:text-white truncate">
                                        Roteiro
                                    </div>
                                    <div className="text-[11px] text-[#383c38] dark:text-[#8c96a4]">
                                        {routeWarrants.length} na rota
                                    </div>
                                </div>
                            </button>

                            <button
                                onClick={() => navigate('/map')}
                                className="neu-card p-3.5 text-left flex items-center gap-3 h-[76px] border-l-4 border-l-amber-700 dark:border-l-amber-300"
                                style={{ backgroundImage: 'linear-gradient(145deg, rgba(217,178,118,0.22), transparent 70%)' }}
                            >
                                <div className="neu-btn h-10 w-10 rounded-full flex items-center justify-center text-amber-900 dark:text-amber-300 shrink-0">
                                    <MapPin size={17} />
                                </div>
                                <div className="min-w-0">
                                    <div className="text-sm font-bold text-[#14171c] dark:text-white truncate">
                                        Mapa
                                    </div>
                                    <div className="text-[11px] text-[#383c38] dark:text-[#8c96a4]">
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
                        className="neu-sheet p-4 pt-2.5 mt-auto w-full text-left transition-all hover:scale-[1.01] group"
                    >
                        <div className="w-10 h-1 rounded-full bg-black/15 dark:bg-white/15 mx-auto mb-2.5" />
                        <div className="flex items-center justify-between gap-3">
                            <div>
                                <div className="text-sm font-bold text-[#1f242b] dark:text-white group-hover:text-[#29b0ff] transition-colors">
                                    Extração de Mandados
                                </div>
                                <div className="text-xs text-[#595e58] dark:text-[#7f8997]">
                                    Extrair dados de PDF automaticamente
                                </div>
                            </div>
                            <span className="neu-btn-blue h-10 w-10 rounded-full flex items-center justify-center shrink-0">
                                <Bot size={18} />
                            </span>
                        </div>
                    </button>
                </section>
            </div>

            {/* =========================================================
                FAIXA COMPACTA — HISTÓRICO DE ÚLTIMAS ATIVIDADES
               ========================================================= */}
            {recentWarrants.length > 0 && (
                <section className="mt-4 neu-panel p-4 md:p-5">
                    <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                            <span className="neu-btn h-7 w-7 rounded-full flex items-center justify-center text-cyan-700 dark:text-[#22d3ee]">
                                <History size={14} />
                            </span>
                            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                                Últimas Atividades
                            </h2>
                        </div>
                        <button
                            onClick={() => navigate('/recents')}
                            className="neu-btn h-7 px-3 rounded-full text-[11px] font-bold text-slate-700 dark:text-[#c5ced9] hover:text-[#29b0ff] flex items-center gap-1"
                        >
                            Ver tudo <ChevronRight size={12} />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                        {recentWarrants.map(w => {
                            const isCompleted = (w.status || '').toUpperCase() === 'CUMPRIDO';
                            const isSearch = (w.type || '').toLowerCase().includes('busca');
                            const isUpdated = Boolean(w.updatedAt && w.createdAt && w.updatedAt !== w.createdAt);
                            const timeLabel = formatActivityTime(w.updatedAt || w.createdAt);

                            const dotColor = isCompleted
                                ? 'bg-lime-500 shadow-[0_0_8px_#84cc16]'
                                : isSearch
                                ? 'bg-red-500 shadow-[0_0_8px_#ef4444]'
                                : 'bg-[#29b0ff] shadow-[0_0_8px_#29b0ff]';

                            const actionBadge = isCompleted
                                ? 'Cumprido'
                                : isUpdated
                                ? 'Alterado'
                                : 'Novo';

                            return (
                                <button
                                    key={w.id}
                                    onClick={() => navigate(`/warrant-detail/${w.id}`)}
                                    className="neu-card py-2.5 px-3.5 text-left flex items-center gap-2.5 group"
                                >
                                    <span className={`h-2 w-2 rounded-full shrink-0 ${dotColor}`} />
                                    <div className="min-w-0 flex-1">
                                        <div className="text-xs font-bold text-[#14171c] dark:text-white truncate group-hover:text-[#29b0ff] transition-colors">
                                            {w.name}
                                        </div>
                                        <div className="text-[10px] text-[#474b47] dark:text-[#7f8997] truncate flex items-center gap-1.5">
                                            <span className="font-semibold">{actionBadge}</span>
                                            {timeLabel && <span>· {timeLabel}</span>}
                                        </div>
                                    </div>
                                    <ChevronRight size={13} className="text-[#595e58] dark:text-[#66707d] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                                </button>
                            );
                        })}
                    </div>
                </section>
            )}
        </div>
    );
};

export default HomePage;
