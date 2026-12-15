
import React, { useState, useCallback } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { jsPDF } from 'jspdf';
import { Database, Save, RefreshCw, Printer, ListTodo, Trash2, Cpu, Home, CheckCircle } from 'lucide-react';
import Header from '../components/Header';
import ConfirmModal from '../components/ConfirmModal';
import BottomNav from '../components/BottomNav';
import { toast } from 'sonner';
import { useWarrants } from '../contexts/WarrantContext';
import ExtractionTab from '../components/ai-assistant/ExtractionTab';
import DatabaseTab from '../components/ai-assistant/DatabaseTab';
import FilesTab from '../components/ai-assistant/FilesTab';

const AIAssistantPage: React.FC = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [activeTab, setActiveTab] = useState<'extraction' | 'database' | 'files'>(
        (searchParams.get('tab') as 'extraction' | 'database' | 'files') || 'extraction'
    );
    const [databaseSelectionCount, setDatabaseSelectionCount] = useState(0);
    const [extractionSaveInfo, setExtractionSaveInfo] = useState<{ count: number; lastSavedId?: string }>({ count: 0 });

    const { warrants } = useWarrants();
    const navigate = useNavigate();

    // Atualiza a URL quando a aba muda
    React.useEffect(() => {
        setSearchParams({ tab: activeTab }, { replace: true });
    }, [activeTab, setSearchParams]);

    const handleDatabaseSelectionChange = useCallback((count: number) => {
        setDatabaseSelectionCount(count);
    }, []);

    const handleExtractionSaveSuccess = useCallback(() => {
        setExtractionSaveInfo(prev => ({ count: prev.count + 1 }));
    }, []);

    // Funções para impressão
    const handlePrintList = useCallback(async () => {
        try {
            const doc = new jsPDF();
            doc.setFontSize(18);
            doc.text("Relatório de Inteligência - Lista de Alvos", 105, 20, { align: 'center' });
            doc.setFontSize(10);
            let y = 40;

            const loadImage = (url: string): Promise<HTMLImageElement> => {
                return new Promise((resolve, reject) => {
                    const img = new Image();
                    img.crossOrigin = 'Anonymous';
                    img.src = url;
                    img.onload = () => resolve(img);
                    img.onerror = reject;
                });
            };

            for (let i = 0; i < warrants.length; i++) {
                const w = warrants[i];
                if (y > 250) { doc.addPage(); y = 20; }

                doc.setDrawColor(200);
                doc.roundedRect(15, y - 5, 180, 25, 2, 2);

                if (w.img) {
                    try {
                        const img = await loadImage(w.img);
                        doc.addImage(img, 'JPEG', 20, y - 2, 18, 18);
                    } catch (e) {
                        doc.setDrawColor(230);
                        doc.rect(20, y - 2, 18, 18);
                        doc.setFontSize(6);
                        doc.text("S/ FOTO", 24, y + 8);
                    }
                } else {
                    doc.setDrawColor(230);
                    doc.rect(20, y - 2, 18, 18);
                    doc.setFontSize(6);
                    doc.text("S/ FOTO", 24, y + 8);
                }

                doc.setFontSize(10);
                doc.setFont('helvetica', 'bold');
                doc.text(`${i + 1}. ${w.name.toUpperCase()}`, 45, y + 2);
                doc.setFontSize(8);
                doc.setFont('helvetica', 'normal');
                doc.text(`RG: ${w.rg || '-'} | CPF: ${w.cpf || '-'}`, 45, y + 7);
                doc.text(`PROCESSO: ${w.number}`, 45, y + 12);
                doc.text(`CRIME: ${w.crime || '-'} | REGIME: ${w.regime || '-'}`, 45, y + 17);

                doc.setTextColor(220, 38, 38);
                doc.setFont('helvetica', 'bold');
                doc.text(`STATUS: ${w.status}`, 150, y + 2);
                doc.setTextColor(0, 0, 0);

                y += 27;
            }

            toast.success("Lista de inteligência com fotos gerada!");
            doc.save(`Lista_Inteligencia_${new Date().getTime()}.pdf`);
        } catch (e) {
            console.error(e);
            toast.error("Erro ao imprimir lista com fotos.");
        }
    }, [warrants]);

    const handlePrintDatabaseSplit = useCallback(() => {
        try {
            const doc = new jsPDF();
            doc.setFontSize(20);
            doc.setTextColor(220, 38, 38);
            doc.text("MANDADOS DE PRISÃO", 105, 20, { align: 'center' });
            doc.setTextColor(0, 0, 0);
            doc.setFontSize(10);
            let y = 40;
            const prison = warrants.filter(w => !w.type.toLowerCase().includes('busca'));

            prison.forEach((w, index) => {
                if (y > 270) { doc.addPage(); y = 20; }
                doc.setFont('helvetica', 'bold');
                doc.text(`${index + 1}. ${w.name}`, 20, y);
                doc.setFont('helvetica', 'normal');
                doc.text(`RG: ${w.rg || '-'} | Proc: ${w.number} | Crime: ${w.crime || '-'}`, 20, y + 5);
                y += 15;
            });

            doc.addPage();
            doc.setFontSize(20);
            doc.setTextColor(249, 115, 22);
            doc.text("BUSCA E APREENSÃO", 105, 20, { align: 'center' });
            doc.setTextColor(0, 0, 0);
            doc.setFontSize(10);
            y = 40;
            const search = warrants.filter(w => w.type.toLowerCase().includes('busca'));

            search.forEach((w, index) => {
                if (y > 270) { doc.addPage(); y = 20; }
                doc.setFont('helvetica', 'bold');
                doc.text(`${index + 1}. ${w.name}`, 20, y);
                doc.setFont('helvetica', 'normal');
                doc.text(`RG: ${w.rg || '-'} | Proc: ${w.number} | Crime: ${w.crime || '-'}`, 20, y + 5);
                y += 15;
            });

            toast.success("Banco de dados completo gerado!");
            doc.save("Banco_Dados_Completo.pdf");
        } catch (e) { toast.error("Erro ao imprimir banco de dados."); }
    }, [warrants]);

    const handlePrintSelected = useCallback(async (selectedIds: string[]) => {
        if (selectedIds.length === 0) {
            toast.error("Nenhum mandado selecionado.");
            return;
        }

        try {
            const doc = new jsPDF();
            doc.setFontSize(18);
            doc.text("Relatório de Inteligência - Mandados Selecionados", 105, 20, { align: 'center' });
            doc.setFontSize(10);
            let y = 40;

            const loadImage = (url: string): Promise<HTMLImageElement> => {
                return new Promise((resolve, reject) => {
                    const img = new Image();
                    img.crossOrigin = 'Anonymous';
                    img.src = url;
                    img.onload = () => resolve(img);
                    img.onerror = reject;
                });
            };

            const selectedData = warrants.filter(w => selectedIds.includes(w.id));

            for (let i = 0; i < selectedData.length; i++) {
                const w = selectedData[i];
                if (y > 250) { doc.addPage(); y = 20; }

                doc.setDrawColor(200);
                doc.roundedRect(15, y - 5, 180, 25, 2, 2);

                if (w.img) {
                    try {
                        const img = await loadImage(w.img);
                        doc.addImage(img, 'JPEG', 20, y - 2, 18, 18);
                    } catch (e) {
                        doc.setDrawColor(230);
                        doc.rect(20, y - 2, 18, 18);
                        doc.setFontSize(6);
                        doc.text("S/ FOTO", 24, y + 8);
                    }
                } else {
                    doc.setDrawColor(230);
                    doc.rect(20, y - 2, 18, 18);
                    doc.setFontSize(6);
                    doc.text("S/ FOTO", 24, y + 8);
                }

                doc.setFontSize(10);
                doc.setFont('helvetica', 'bold');
                doc.text(`${i + 1}. ${w.name.toUpperCase()}`, 45, y + 2);
                doc.setFontSize(8);
                doc.setFont('helvetica', 'normal');
                doc.text(`RG: ${w.rg || '-'} | CPF: ${w.cpf || '-'}`, 45, y + 7);
                doc.text(`PROCESSO: ${w.number}`, 45, y + 12);
                doc.text(`CRIME: ${w.crime || '-'} | REGIME: ${w.regime || '-'}`, 45, y + 17);

                doc.setTextColor(220, 38, 38);
                doc.setFont('helvetica', 'bold');
                doc.text(`STATUS: ${w.status}`, 150, y + 2);
                doc.setTextColor(0, 0, 0);

                y += 27;
            }

            toast.success(`${selectedIds.length} mandados selecionados foram impressos.`);
            doc.save(`Mandados_Selecionados_${new Date().getTime()}.pdf`);
        } catch (e) {
            console.error(e);
            toast.error("Erro ao imprimir selecionados.");
        }
    }, [warrants]);

    return (
        <div className="min-h-screen pb-16 bg-transparent">
            <Header title="Assistente IA — DIG" back showHome />

            <div className="max-w-5xl mx-auto px-3 md:px-6 pt-5 space-y-6">
                {/* Pill Switcher Neumórfico com Cores Neon */}
                <div className="neu-inset p-1.5 rounded-full flex gap-1.5 max-w-xl mx-auto">
                    <button
                        onClick={() => setActiveTab('extraction')}
                        style={
                            activeTab === 'extraction'
                                ? {
                                      background: 'linear-gradient(145deg, #c084fc 0%, #7c3aed 100%)',
                                      boxShadow: '0 0 20px rgba(192,132,252,0.5), inset 0 1px 3px rgba(255,255,255,0.4)',
                                  }
                                : undefined
                        }
                        className={`flex-1 py-2.5 text-xs font-bold rounded-full transition-all ${
                            activeTab === 'extraction'
                                ? 'text-white'
                                : 'text-text-secondary-light dark:text-[#8e98a6] hover:text-text-light dark:hover:text-white'
                        }`}
                    >
                        Nova Extração
                    </button>
                    <button
                        onClick={() => setActiveTab('database')}
                        className={`flex-1 py-2.5 text-xs font-bold rounded-full transition-all relative ${
                            activeTab === 'database'
                                ? 'neu-btn-blue text-white'
                                : 'text-text-secondary-light dark:text-[#8e98a6] hover:text-text-light dark:hover:text-white'
                        }`}
                    >
                        Banco de Dados
                        {databaseSelectionCount > 0 && (
                            <span className="ml-1.5 inline-flex items-center justify-center bg-black/25 text-white text-[10px] px-1.5 py-0.5 rounded-full">
                                {databaseSelectionCount}
                            </span>
                        )}
                    </button>
                    <button
                        onClick={() => setActiveTab('files')}
                        style={
                            activeTab === 'files'
                                ? {
                                      background: 'linear-gradient(145deg, #22d3ee 0%, #0891b2 100%)',
                                      boxShadow: '0 0 20px rgba(34,211,238,0.48), inset 0 1px 3px rgba(255,255,255,0.4)',
                                  }
                                : undefined
                        }
                        className={`flex-1 py-2.5 text-xs font-bold rounded-full transition-all ${
                            activeTab === 'files'
                                ? 'text-white'
                                : 'text-text-secondary-light dark:text-[#8e98a6] hover:text-text-light dark:hover:text-white'
                        }`}
                    >
                        Arquivos
                    </button>
                </div>

                {/* Conteúdo da Aba */}
                <div>
                    {activeTab === 'extraction' && <ExtractionTab key="extraction" onSaveSuccess={handleExtractionSaveSuccess} />}
                    {activeTab === 'database' && (
                        <DatabaseTab
                            key="database"
                            onSelectionChange={handleDatabaseSelectionChange}
                            onPrintSelected={handlePrintSelected}
                            onPrintList={handlePrintList}
                            onPrintDatabaseSplit={handlePrintDatabaseSplit}
                        />
                    )}
                    {activeTab === 'files' && <FilesTab key="files" />}
                </div>

                {/* Ações de Impressão (somente na aba Banco de Dados) */}
                {activeTab === 'database' && (
                    <div className="neu-panel !rounded-full p-2.5 max-w-md mx-auto flex items-center justify-center gap-2.5">
                        {databaseSelectionCount > 0 && (
                            <button
                                onClick={() => handlePrintSelected(warrants.filter(() => databaseSelectionCount > 0).map(w => w.id).slice(0, databaseSelectionCount))}
                                className="neu-btn-lime flex-1 py-2.5 px-4 rounded-full text-xs font-bold flex items-center justify-center gap-2"
                            >
                                <Printer size={15} /> Selecionados ({databaseSelectionCount})
                            </button>
                        )}
                        <button
                            onClick={handlePrintList}
                            className="neu-btn flex-1 py-2.5 px-4 rounded-full text-xs font-bold text-text-light dark:text-[#cbd5e1] flex items-center justify-center gap-2"
                        >
                            <ListTodo size={15} className="text-[#29b0ff]" /> Lista
                        </button>
                        <button
                            onClick={handlePrintDatabaseSplit}
                            className="neu-btn-blue flex-1 py-2.5 px-4 rounded-full text-xs font-bold flex items-center justify-center gap-2"
                        >
                            <Printer size={15} /> Tudo
                        </button>
                    </div>
                )}
            </div>
            <BottomNav />
        </div>
    );
};

export default AIAssistantPage;
