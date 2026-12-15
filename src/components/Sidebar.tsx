
import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useSwipe } from '../hooks/useSwipe';
import {
    Home,
    Search,
    PlusCircle,
    BarChart2,
    Map,
    Bot,
    ShieldAlert,
    User,
    Menu,
    X,
    FileText,
    Activity,
    LogOut,
    ChevronRight,
    ChevronLeft,
    Siren,
    Sun,
    Moon,
    Bell,
    Settings,
    FileSearch,
    Database,
    FileCheck,
    Users
} from 'lucide-react';
import { supabase } from '../supabaseClient';
import { toast } from 'sonner';

interface SidebarProps {
    routeCount?: number;
    isCollapsed: boolean;
    toggleCollapse: () => void;
    isDark: boolean;
    toggleTheme: () => void;
    hasNotifications?: boolean;
    onToggleNotifications?: () => void;
}



// ... imports

const Sidebar = ({ routeCount = 0, isCollapsed, toggleCollapse, isDark, toggleTheme, hasNotifications = false, onToggleNotifications }: SidebarProps) => {
    const [isOpen, setIsOpen] = useState(false); // Mobile state
    const [isAdmin, setIsAdmin] = useState(false);
    const [pendingCount, setPendingCount] = useState(0);
    const location = useLocation();

    // Swipe to Open/Close Sidebar (Mobile)
    const { onTouchStart, onTouchMove, onTouchEnd } = useSwipe({
        onSwipeLeft: () => setIsOpen(false),
        onSwipeRight: () => setIsOpen(true),
    });

    useEffect(() => {
        const checkAdminAndPending = async () => {
            const { data: { user } } = await supabase.auth.getUser();
            if (user?.user_metadata?.role === 'admin' || user?.email === 'william.castro@policiacivil.sp.gov.br') {
                setIsAdmin(true);

                // Count pending users - Exclude current user if they are the master admin
                const { count, error } = await supabase
                    .from('profiles')
                    .select('*', { count: 'exact', head: true })
                    .eq('authorized', false)
                    .neq('email', 'william.castro@policiacivil.sp.gov.br');

                if (!error) setPendingCount(count || 0);
            }
        };

        checkAdminAndPending();

        // Refresh count every 5 minutes
        const interval = setInterval(checkAdminAndPending, 5 * 60 * 1000);
        return () => clearInterval(interval);
    }, []);

    // Fecha a sidebar ao navegar em mobile
    React.useEffect(() => {
        setIsOpen(false);
    }, [location.pathname]);

    const handleLogout = async () => {
        await supabase.auth.signOut();
    };

    type NeonColor = 'blue' | 'red' | 'lime' | 'cyan' | 'amber' | 'purple';

    const NEON_STYLES: Record<NeonColor, {
        activeBg: string;
        activeShadow: string;
        iconColor: string;
        dotColor: string;
        textOnActive: string;
    }> = {
        blue: {
            activeBg: 'linear-gradient(145deg, #2bb3ff 0%, #0075e6 100%)',
            activeShadow: '0 0 22px rgba(41, 176, 255, 0.55), 4px 6px 14px rgba(0,0,0,0.35), inset 0 1px 3px rgba(255,255,255,0.4)',
            iconColor: 'text-sky-600 dark:text-[#38bdf8]',
            dotColor: '#29b0ff',
            textOnActive: 'text-white',
        },
        red: {
            activeBg: 'linear-gradient(145deg, #ff4d6d 0%, #dc2626 100%)',
            activeShadow: '0 0 22px rgba(255, 77, 109, 0.55), 4px 6px 14px rgba(0,0,0,0.35), inset 0 1px 3px rgba(255,255,255,0.35)',
            iconColor: 'text-red-600 dark:text-[#ff4d6d]',
            dotColor: '#ff4d6d',
            textOnActive: 'text-white',
        },
        lime: {
            activeBg: 'linear-gradient(145deg, #a3e635 0%, #65a30d 100%)',
            activeShadow: '0 0 22px rgba(163, 230, 53, 0.55), 4px 6px 14px rgba(0,0,0,0.32), inset 0 1px 3px rgba(255,255,255,0.45)',
            iconColor: 'text-lime-700 dark:text-[#a3e635]',
            dotColor: '#a3e635',
            textOnActive: 'text-[#122005]',
        },
        cyan: {
            activeBg: 'linear-gradient(145deg, #22d3ee 0%, #0891b2 100%)',
            activeShadow: '0 0 22px rgba(34, 211, 238, 0.55), 4px 6px 14px rgba(0,0,0,0.35), inset 0 1px 3px rgba(255,255,255,0.4)',
            iconColor: 'text-cyan-700 dark:text-[#22d3ee]',
            dotColor: '#22d3ee',
            textOnActive: 'text-white',
        },
        amber: {
            activeBg: 'linear-gradient(145deg, #fbbf24 0%, #d97706 100%)',
            activeShadow: '0 0 22px rgba(251, 191, 36, 0.52), 4px 6px 14px rgba(0,0,0,0.32), inset 0 1px 3px rgba(255,255,255,0.45)',
            iconColor: 'text-amber-700 dark:text-[#fbbf24]',
            dotColor: '#fbbf24',
            textOnActive: 'text-[#1f1302]',
        },
        purple: {
            activeBg: 'linear-gradient(145deg, #c084fc 0%, #7c3aed 100%)',
            activeShadow: '0 0 22px rgba(192, 132, 252, 0.52), 4px 6px 14px rgba(0,0,0,0.35), inset 0 1px 3px rgba(255,255,255,0.4)',
            iconColor: 'text-purple-700 dark:text-[#c084fc]',
            dotColor: '#c084fc',
            textOnActive: 'text-white',
        },
    };

    const mainNavItems: { icon: any; label: string; path: string; neon: NeonColor; badge?: number; isAlert?: boolean }[] = [
        { icon: Home, label: 'Início', path: '/', neon: 'blue' },
        { icon: FileText, label: 'Mandados', path: '/warrant-list', neon: 'blue' },
        { icon: FileSearch, label: 'Busca e Apreensão', path: '/minor-search', neon: 'red' },
        { icon: FileCheck, label: 'Contramandados', path: '/counter-warrants', neon: 'lime' },
        { icon: PlusCircle, label: 'Novo Registro', path: '/new-warrant', neon: 'lime' },
        { icon: Search, label: 'Busca Avançada', path: '/advanced-search', neon: 'cyan' },
    ];

    const operationalNavItems: { icon: any; label: string; path: string; neon: NeonColor; badge?: number; isAlert?: boolean }[] = [
        { icon: Map, label: 'Roteiro Tático', path: '/route-planner', badge: routeCount, neon: 'lime' },
        { icon: Bot, label: 'Extrair Mandado', path: '/ai-assistant?tab=extraction', neon: 'purple' },
        { icon: BarChart2, label: 'Estatísticas', path: '/stats', neon: 'amber' },
    ];

    const systemNavItems: { icon: any; label: string; path: string; neon: NeonColor; badge?: number; isAlert?: boolean }[] = [
        { icon: Activity, label: 'Log de Atividade', path: '/recents', neon: 'cyan' },
        { icon: Database, label: 'Banco de Dados', path: '/ai-assistant?tab=database', neon: 'blue' },
        ...(isAdmin ? [{ icon: ShieldAlert, label: 'Auditoria', path: '/audit', neon: 'red' as NeonColor }] : []),
    ];

    const checkItemActive = (path: string, isActive: boolean) => {
        if (path.includes('?tab=')) {
            const pathPart = path.split('?')[0];
            const tabPart = path.split('tab=')[1];
            const currentTab = new URLSearchParams(location.search).get('tab');
            return location.pathname === pathPart && (currentTab === tabPart || (!currentTab && tabPart === 'extraction'));
        }
        if (location.pathname === '/ai-assistant' && !path.includes('ai-assistant')) {
            return false;
        }
        return isActive;
    };

    const NavGroup = ({ title, items }: { title?: string, items: { icon: any; label: string; path: string; neon: NeonColor; badge?: number; isAlert?: boolean }[] }) => (
        <div className="mb-5">
            {title && !isCollapsed && (
                <h3 className="px-5 mb-2.5 text-[9px] font-black text-[#3b4046] dark:text-[#7f8997] uppercase tracking-[0.28em] flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#29b0ff] shadow-[0_0_8px_#29b0ff]"></span>
                    {title}
                </h3>
            )}
            <div className="space-y-2">
                {items.map((item) => {
                    const style = NEON_STYLES[item.neon];
                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            title={isCollapsed ? item.label : ''}
                            className="block mx-3"
                        >
                            {({ isActive }) => {
                                const active = checkItemActive(item.path, isActive);
                                return (
                                    <div
                                        style={
                                            active
                                                ? {
                                                      background: style.activeBg,
                                                      boxShadow: style.activeShadow,
                                                      border: '1px solid rgba(255,255,255,0.32)',
                                                  }
                                                : undefined
                                        }
                                        className={`
                                            flex items-center ${isCollapsed ? 'justify-center px-0 py-2.5' : 'justify-start px-3 py-2.5'}
                                            rounded-2xl transition-all duration-200 group relative
                                            ${active
                                                ? `${style.textOnActive} scale-[1.01]`
                                                : 'neu-btn text-[#1b1f25] dark:text-[#cbd5e1] hover:scale-[1.01]'
                                            }
                                        `}
                                    >
                                        <div className="flex items-center gap-3 relative z-10 min-w-0">
                                            <span
                                                className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                                                    active
                                                        ? 'bg-black/15 text-current'
                                                        : `neu-inset ${style.iconColor} group-hover:scale-110`
                                                }`}
                                            >
                                                <item.icon size={16} strokeWidth={active ? 2.5 : 2.2} />
                                            </span>
                                            {!isCollapsed && (
                                                <span className="text-[13px] font-bold tracking-wide truncate">
                                                    {item.label}
                                                </span>
                                            )}
                                        </div>

                                        {item.badge ? (
                                            isCollapsed ? (
                                                <div
                                                    className="absolute top-1.5 right-1.5 h-2.5 w-2.5 rounded-full animate-pulse"
                                                    style={{ backgroundColor: style.dotColor, boxShadow: `0 0 8px ${style.dotColor}` }}
                                                />
                                            ) : (
                                                <span
                                                    className={`ml-auto relative z-10 flex h-5 min-w-[20px] px-1.5 items-center justify-center rounded-full text-[10px] font-black ${
                                                        active ? 'bg-black/20 text-current' : 'bg-black/15 dark:bg-white/10 text-current'
                                                    }`}
                                                >
                                                    {item.badge}
                                                </span>
                                            )
                                        ) : null}
                                    </div>
                                );
                            }}
                        </NavLink>
                    );
                })}
            </div>
        </div>
    );

    return (
        <>
            {/* Mobile Header / Toggle */}
            <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-[#beb8ac]/95 dark:bg-[#1b1f25]/95 backdrop-blur-md border-b border-black/10 dark:border-white/5 flex items-center justify-between px-4 z-50">
                <div className="flex items-center gap-2">
                    <img
                        src="/novo_brasao_lock.png"
                        alt="Brasão"
                        className="h-10 w-auto object-contain tactical-shield-clip drop-shadow-[0_0_4px_rgba(226,232,240,0.6)]"
                    />
                </div>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="p-2 text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white transition-colors active:scale-95"
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Backdrop */}
            {isOpen && (
                <div
                    className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-[2px] z-40 transition-opacity duration-300"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Sidebar Container */}
            <aside
                className={`
                    fixed top-0 bottom-0 left-0 z-50
                    bg-[#c1bbb0] dark:bg-[#1b1f25] border-r border-black/10 dark:border-white/[0.06]
                    flex flex-col
                    transform transition-all duration-300 cubic-bezier(0.4, 0, 0.2, 1)
                    pt-16 md:pt-0
                    ${isCollapsed ? 'w-20' : 'w-56'}
                    ${isOpen ? 'translate-x-0 shadow-2xl shadow-black/40 w-56' : '-translate-x-full md:translate-x-0'}
                `}
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={onTouchEnd}
            >
                {/* Desktop Header */}
                <div className={`hidden md:flex items-center ${isCollapsed ? 'justify-center' : 'justify-between px-6'} h-20 border-b border-black/10 dark:border-white/[0.06] relative`}>
                    <div className="flex items-center gap-3">
                        <img
                            src="/novo_brasao_lock.png"
                            alt="Brasão PCSP"
                            className="h-11 w-auto object-contain shrink-0 tactical-shield-clip drop-shadow-[0_6px_12px_rgba(0,0,0,0.4)]"
                        />
                        {!isCollapsed && (
                            <div className="flex flex-col">
                                <h1 className="font-bold text-base text-[#1c2127] dark:text-white tracking-wider whitespace-nowrap overflow-hidden leading-none">
                                    DIG Jacareí
                                </h1>
                                <span className="text-[10px] text-[#5e635c] dark:text-[#7f8997] mt-1">Capturas</span>
                            </div>
                        )}
                    </div>

                    <button
                        onClick={toggleCollapse}
                        className="neu-btn h-7 w-7 rounded-full flex items-center justify-center text-[#454a52] dark:text-[#8e98a6] hover:text-[#111] dark:hover:text-white absolute -right-3.5 top-1/2 -translate-y-1/2 z-20"
                    >
                        {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
                    </button>
                </div>

                {/* Nav Links */}
                <nav className="flex-1 overflow-y-auto py-6 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden overflow-x-hidden">
                    <NavGroup title="Principal" items={mainNavItems} />
                    <NavGroup title="Operacional" items={operationalNavItems} />
                    <NavGroup title="Sistema" items={systemNavItems} />
                </nav>

                {/* Footer */}
                <div className="p-3 border-t border-black/10 dark:border-white/[0.06] bg-[#b5afa3] dark:bg-[#181b20]/90 backdrop-blur-sm flex flex-col gap-3">
                    {/* Theme and Notifications — Botões Circulares Neumórficos Neon */}
                    <div className={`flex items-center ${isCollapsed ? 'flex-col gap-3' : 'justify-between px-2'}`}>
                        <button
                            onClick={toggleTheme}
                            className="neu-btn h-10 w-10 rounded-full flex items-center justify-center text-amber-600 dark:text-[#fbbf24] relative"
                            title={isDark ? "Modo Claro" : "Modo Escuro"}
                        >
                            {isDark ? <Sun size={18} /> : <Moon size={18} />}
                        </button>

                        {/* Gestão de Acesso (Entre Tema e Sino) */}
                        {isAdmin && (
                            <NavLink
                                to="/admin/users"
                                className={({ isActive }) => `
                                    h-10 w-10 rounded-full flex items-center justify-center relative transition-all
                                    ${isActive ? 'neu-btn-lime' : 'neu-btn text-lime-700 dark:text-[#a3e635]'}
                                `}
                                title="Gestão de Acesso"
                            >
                                <Users size={18} />
                                {pendingCount > 0 && (
                                    <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full shadow-[0_0_8px_#ef4444] animate-pulse" />
                                )}
                            </NavLink>
                        )}

                        <button
                            onClick={() => onToggleNotifications ? onToggleNotifications() : toast.info(hasNotifications ? 'Novas notificações' : 'Nenhuma notificação nova')}
                            className="neu-btn h-10 w-10 rounded-full flex items-center justify-center text-red-600 dark:text-[#ff4d6d] relative"
                            title="Notificações"
                        >
                            <Bell size={18} />
                            {hasNotifications && (
                                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full shadow-[0_0_8px_#ef4444]" />
                            )}
                        </button>
                    </div>

                    {/* User Profile */}
                    <NavLink
                        to="/profile"
                        className={`
                        flex items-center gap-3 p-2 rounded-xl border border-black/10 dark:border-white/5 bg-[#cac4b8] dark:bg-white/5 
                        ${isCollapsed ? 'justify-center border-0 bg-transparent p-0' : 'hover:bg-[#d3cdc1] dark:hover:bg-white/10 hover:border-blue-500/30'} 
                        transition-all duration-300 group
                    `}>
                        {isCollapsed ? (
                            <div className="relative cursor-pointer group">
                                <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-zinc-800 flex items-center justify-center border border-slate-300 dark:border-white/10 group-hover:border-blue-500 transition-all overflow-hidden">
                                    <User size={20} className="text-slate-500 dark:text-zinc-400 group-hover:text-blue-600 dark:group-hover:text-white" />
                                </div>
                                <div className="absolute bottom-0 right-0 h-2.5 w-2.5 bg-green-500 rounded-full border-2 border-white dark:border-[#09090b]" />
                            </div>
                        ) : (
                            <>
                                <div className="relative">
                                    <div className="w-9 h-9 rounded-full bg-slate-200 dark:bg-zinc-800 flex items-center justify-center border border-slate-300 dark:border-white/10 group-hover:border-blue-500 transition-all overflow-hidden">
                                        <User size={18} className="text-slate-500 dark:text-zinc-400 group-hover:text-blue-600 dark:group-hover:text-white" />
                                    </div>
                                    <div className="absolute bottom-0 right-0 h-2.5 w-2.5 bg-green-500 rounded-full border-2 border-white dark:border-[#09090b]" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-xs font-bold text-slate-900 dark:text-white truncate">Investigador</p>
                                    <p className="text-[10px] text-slate-500 dark:text-zinc-500 uppercase tracking-wider truncate">Em Serviço</p>
                                </div>
                                <button
                                    onClick={(e) => {
                                        e.preventDefault();
                                        handleLogout();
                                    }}
                                    className="p-1.5 rounded-lg text-red-400/50 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                                    title="Sair"
                                >
                                    <LogOut size={16} />
                                </button>
                            </>
                        )}
                    </NavLink>
                </div>
            </aside >
        </>
    );
};

export default Sidebar;
