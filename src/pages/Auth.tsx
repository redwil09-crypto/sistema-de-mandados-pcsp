
import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import { Mail, Lock, Loader2, Shield, AlertCircle, UserPlus, LogIn, User, Smartphone, Building2, BadgeCheck, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

export default function Auth() {
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [rg, setRg] = useState('');
    const [cargo, setCargo] = useState('');
    const [ddd, setDdd] = useState('11');
    const [phone, setPhone] = useState('');
    const [workplace, setWorkplace] = useState('');
    const [isSignUp, setIsSignUp] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isSuccess, setIsSuccess] = useState(false);

    const isInstitutionalEmail = email.toLowerCase().endsWith('@policiacivil.sp.gov.br');

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        if (isSignUp && !isInstitutionalEmail) {
            setError('Apenas e-mails @policiacivil.sp.gov.br são permitidos.');
            setLoading(false);
            return;
        }

        try {
            if (isSignUp) {
                const { error } = await supabase.auth.signUp({
                    email,
                    password,
                    options: {
                        data: {
                            full_name: fullName,
                            rg: rg,
                            cargo: cargo,
                            phone: `(${ddd}) ${phone}`,
                            workplace: workplace,
                            role: 'agente',
                            authorized: false // Pending admin approval
                        }
                    }
                });
                if (error) throw error;
                setIsSuccess(true);
            } else {
                const { data, error } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });
                if (error) throw error;

                // Explicit check for authorization
                if (data.user && data.user.user_metadata.authorized === false) {
                    // We'll handle this in App.tsx, but let's notify here if we can
                }
            }
        } catch (error: any) {
            setError(error.message === 'Invalid login credentials' ? 'E-mail ou senha incorreta' : error.message);
        } finally {
            setLoading(false);
        }
    };

    if (isSuccess) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#f0f9f4] px-4 py-12">
                <div className="w-full max-w-sm bg-white rounded-[32px] p-8 shadow-xl text-center space-y-8 animate-in fade-in zoom-in duration-500">
                    <div className="flex justify-center">
                        <div className="w-20 h-20 bg-[#e6f6ec] rounded-full flex items-center justify-center">
                            <CheckCircle2 size={40} className="text-[#2eb872]" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <h2 className="text-2xl font-bold text-[#1a4d33]">Cadastro Realizado!</h2>
                        <p className="text-sm text-[#2eb872] font-medium">Seu cadastro foi recebido com sucesso.</p>
                    </div>

                    <div className="bg-[#f8fdfa] border border-[#e6f6ec] rounded-2xl p-6 text-left space-y-6">
                        <div className="flex gap-4">
                            <div className="mt-1">
                                <Mail size={18} className="text-[#2eb872]" />
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-[#1a4d33] mb-1">Verifique seu e-mail</h3>
                                <p className="text-[11px] text-[#4a7a61] leading-relaxed">
                                    Um link de confirmação foi enviado para sua caixa de entrada. Verifique também a pasta de spam.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="mt-1 text-[#2eb872]">
                                <Shield size={18} />
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-[#1a4d33] mb-1">Aprovação administrativa</h3>
                                <p className="text-[11px] text-[#4a7a61] leading-relaxed">
                                    Após confirmar seu e-mail, um administrador precisará liberar seu acesso ao sistema.
                                </p>
                            </div>
                        </div>
                    </div>

                    <p className="text-[10px] text-[#2eb872]/60 font-medium italic">
                        Você será notificado por e-mail quando seu acesso for aprovado.
                    </p>

                    <button
                        onClick={() => setIsSuccess(false)}
                        className="w-full py-4 bg-[#2eb872] hover:bg-[#259b5f] text-white font-bold rounded-xl transition-all active:scale-95 shadow-lg shadow-[#2eb872]/20"
                    >
                        Voltar para o Login
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div
            className="flex min-h-screen items-center justify-center px-4 py-10 relative overflow-hidden"
            style={{ background: 'radial-gradient(circle at 20% 0%, #2b3138 0%, #1c2026 52%, #13161a 100%)' }}
        >
            <div className={`w-full ${isSignUp ? 'max-w-md' : 'max-w-[380px]'} relative z-10 transition-all duration-500`}>
                <div className="neu-panel p-8 md:p-9 space-y-7">
                    {!isSignUp && (
                        <div className="text-center space-y-2">
                            <p className="text-[11px] font-medium tracking-[0.25em] text-[#7f8997] uppercase">
                                DIG Jacareí
                            </p>
                            <h2 className="text-2xl font-bold tracking-tight text-white">
                                Capturas
                            </h2>
                            <div className="pt-3 flex justify-center">
                                <img
                                    src="/novo_brasao_lock.png"
                                    alt="Brasão PCSP"
                                    className="h-24 w-auto object-contain tactical-shield-clip drop-shadow-[0_14px_24px_rgba(0,0,0,0.75)]"
                                />
                            </div>
                        </div>
                    )}

                    {/* Pill Switcher Neumórfico */}
                    <div className="neu-inset p-1.5 rounded-full flex gap-1.5">
                        <button
                            type="button"
                            onClick={() => { setIsSignUp(false); setError(null); }}
                            className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-xs font-semibold rounded-full transition-all ${
                                !isSignUp ? 'neu-btn-blue text-white' : 'text-[#8e98a6] hover:text-white'
                            }`}
                        >
                            <LogIn size={14} /> Entrar
                        </button>
                        <button
                            type="button"
                            onClick={() => { setIsSignUp(true); setError(null); }}
                            className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-xs font-semibold rounded-full transition-all ${
                                isSignUp ? 'neu-btn-blue text-white' : 'text-[#8e98a6] hover:text-white'
                            }`}
                        >
                            <UserPlus size={14} /> Cadastrar
                        </button>
                    </div>

                    <form className="space-y-4" onSubmit={handleAuth}>
                        {error && (
                            <div className="bg-rose-500/10 text-rose-400 p-3 rounded-2xl flex items-center gap-2 text-xs font-semibold border border-rose-500/25">
                                <AlertCircle size={16} />
                                {error}
                            </div>
                        )}

                        {isSignUp && (
                            <div className="grid grid-cols-1 gap-4 animate-in slide-in-from-bottom-4 duration-500">
                                <div className="space-y-1">
                                    <label className="block text-[9px] font-black uppercase tracking-widest text-[#2eb872] ml-1">Nome Completo</label>
                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-0 flex items-center pl-4 transition-colors group-focus-within:text-[#2eb872] text-white/20">
                                            <User size={16} />
                                        </div>
                                        <input
                                            type="text"
                                            required
                                            value={fullName}
                                            onChange={(e) => setFullName(e.target.value)}
                                            className="block w-full rounded-xl border border-white/5 bg-background-dark/50 py-3 pl-11 text-white placeholder:text-white/10 focus:ring-1 focus:ring-[#2eb872]/20 focus:border-[#2eb872]/50 outline-none transition-all text-sm"
                                            placeholder="William Campos de Assis Castro"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="block text-[9px] font-black uppercase tracking-widest text-[#2eb872] ml-1">RG</label>
                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-0 flex items-center pl-4 transition-colors group-focus-within:text-[#2eb872] text-white/20">
                                            <BadgeCheck size={16} />
                                        </div>
                                        <input
                                            type="text"
                                            required
                                            value={rg}
                                            onChange={(e) => setRg(e.target.value)}
                                            className="block w-full rounded-xl border border-white/5 bg-background-dark/50 py-3 pl-11 text-white placeholder:text-white/10 focus:ring-1 focus:ring-[#2eb872]/20 focus:border-[#2eb872]/50 outline-none transition-all text-sm"
                                            placeholder="34.555.149"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="block text-[9px] font-black uppercase tracking-widest text-[#2eb872] ml-1">Cargo</label>
                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-0 flex items-center pl-4 transition-colors group-focus-within:text-[#2eb872] text-white/20">
                                            <Shield size={16} />
                                        </div>
                                        <input
                                            type="text"
                                            required
                                            value={cargo}
                                            onChange={(e) => setCargo(e.target.value)}
                                            className="block w-full rounded-xl border border-white/5 bg-background-dark/50 py-3 pl-11 text-white placeholder:text-white/10 focus:ring-1 focus:ring-[#2eb872]/20 focus:border-[#2eb872]/50 outline-none transition-all text-sm"
                                            placeholder="Agente policial"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-4 gap-2">
                                    <div className="col-span-1 space-y-1">
                                        <label className="block text-[9px] font-black uppercase tracking-widest text-[#2eb872] ml-1">DDD</label>
                                        <input
                                            type="text"
                                            maxLength={2}
                                            value={ddd}
                                            onChange={(e) => setDdd(e.target.value)}
                                            className="block w-full rounded-xl border border-white/5 bg-background-dark/50 py-3 text-center text-white outline-none focus:border-[#2eb872]/50 text-sm"
                                        />
                                    </div>
                                    <div className="col-span-3 space-y-1">
                                        <label className="block text-[9px] font-black uppercase tracking-widest text-[#2eb872] ml-1">Telefone Celular</label>
                                        <div className="relative group">
                                            <div className="absolute inset-y-0 left-0 flex items-center pl-4 transition-colors group-focus-within:text-[#2eb872] text-white/20">
                                                <Smartphone size={16} />
                                            </div>
                                            <input
                                                type="text"
                                                required
                                                value={phone}
                                                onChange={(e) => setPhone(e.target.value)}
                                                className="block w-full rounded-xl border border-white/5 bg-background-dark/50 py-3 pl-11 text-white placeholder:text-white/10 focus:ring-1 focus:ring-[#2eb872]/20 focus:border-[#2eb872]/50 outline-none transition-all text-sm"
                                                placeholder="9 8831-3988"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="block text-[9px] font-black uppercase tracking-widest text-[#2eb872] ml-1">Local de Trabalho</label>
                                    <div className="relative group">
                                        <div className="absolute inset-y-0 left-0 flex items-center pl-4 transition-colors group-focus-within:text-[#2eb872] text-white/20">
                                            <Building2 size={16} />
                                        </div>
                                        <input
                                            type="text"
                                            required
                                            value={workplace}
                                            onChange={(e) => setWorkplace(e.target.value)}
                                            className="block w-full rounded-xl border border-white/5 bg-background-dark/50 py-3 pl-11 text-white placeholder:text-white/10 focus:ring-1 focus:ring-[#2eb872]/20 focus:border-[#2eb872]/50 outline-none transition-all text-sm"
                                            placeholder="Dig-jacarei"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="space-y-1.5">
                            <label className="block text-[11px] font-semibold text-[#8e98a6] ml-1">Email institucional</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 flex items-center pl-4 text-[#6d7785] group-focus-within:text-[#29b0ff]">
                                    <Mail size={16} />
                                </div>
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="neu-inset block w-full rounded-2xl py-3.5 pl-11 pr-4 text-white placeholder:text-[#525b68] focus:outline-none focus:border-[#29b0ff]/50 transition-all text-sm"
                                    placeholder="nome@policiacivil.sp.gov.br"
                                />
                            </div>
                            {isSignUp && email && isInstitutionalEmail && (
                                <div className="mt-2 flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-500/10 text-emerald-400">
                                    <CheckCircle2 size={14} />
                                    <span className="text-[11px] font-semibold">Domínio Polícia Civil — SP</span>
                                </div>
                            )}
                        </div>

                        <div className="space-y-1.5">
                            <label className="block text-[11px] font-semibold text-[#8e98a6] ml-1">Senha</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 flex items-center pl-4 text-[#6d7785] group-focus-within:text-[#29b0ff]">
                                    <Lock size={16} />
                                </div>
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="neu-inset block w-full rounded-2xl py-3.5 pl-11 pr-4 text-white placeholder:text-[#525b68] focus:outline-none focus:border-[#29b0ff]/50 transition-all text-sm"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <div className="pt-4 flex flex-col items-center gap-3">
                            <button
                                type="submit"
                                disabled={loading}
                                className="neu-btn-blue h-[68px] w-[68px] rounded-full flex items-center justify-center disabled:opacity-50"
                                title={isSignUp ? 'Cadastrar' : 'Acessar Sistema'}
                            >
                                {loading ? (
                                    <Loader2 className="animate-spin" size={24} />
                                ) : (
                                    <Lock size={24} />
                                )}
                            </button>
                            <span className="text-xs font-semibold text-white/85">
                                {isSignUp ? 'Toque para cadastrar' : 'Toque para acessar'}
                            </span>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
