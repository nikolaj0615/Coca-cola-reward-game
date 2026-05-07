import { useState,  } from 'react';
import * as XLSX from 'xlsx';
import {importCodesApi} from "../pages/dashboard/pages/codes/codes.api.tsx";


interface Gift {
    id: string;
    name: string;
}

interface ImportCodesModalProps {
    onClose: () => void;
    onSuccess: () => void;
    gifts: Gift[]
}

export default function ImportCodesModal({ onClose, onSuccess, gifts }: ImportCodesModalProps) {
    const [step, setStep] = useState(1);
    const [selectedGiftId, setSelectedGiftId] = useState<string | null>(null);
    const [codes, setCodes] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);


    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            const data = event.target?.result;
            const workbook = XLSX.read(data, { type: 'binary' });
            const sheet = workbook.Sheets[workbook.SheetNames[0]];
            const rows: string[][] = XLSX.utils.sheet_to_json(sheet, { header: 1 });
            const parsedCodes = rows
                .flat()
                .map((code) => String(code).trim())
                .filter((code) => code.length > 0);
            setCodes(parsedCodes);
            setStep(3);
        };
        reader.readAsBinaryString(file);
    };

    const handleImport = async () => {
        if (!selectedGiftId) return;
        setLoading(true);
        try {
            await importCodesApi(selectedGiftId, codes);
            onSuccess();
            onClose();
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
            <div className="bg-surface border border-border rounded-2xl p-8 w-full max-w-lg shadow-lg">

                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-white">Import kodova</h2>
                    <button onClick={onClose} className="text-text-muted hover:text-white">✕</button>
                </div>

                <div className="flex items-center gap-2 mb-8">
                    {[1, 2, 3].map((s) => (
                        <div key={s} className={`flex-1 h-1 rounded-full ${step >= s ? 'bg-primary' : 'bg-border'}`} />
                    ))}
                </div>

                {step === 1 && (
                    <div className="space-y-4">
                        <p className="text-text-muted text-sm">Odaberite tip poklona za koji importujete kodove.</p>
                        <select
                            value={selectedGiftId ?? ''}
                            onChange={(e) => setSelectedGiftId(e.target.value)}
                            className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primary"
                        >
                            <option value="">Odaberite tip poklona</option>
                            {gifts.map((gift) => (
                                <option key={gift.id} value={gift.id}>{gift.name}</option>
                            ))}
                        </select>
                        <button
                            onClick={() => setStep(2)}
                            disabled={!selectedGiftId}
                            className="w-full bg-primary hover:bg-primary-hover text-white font-semibold rounded-lg py-3 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Dalje
                        </button>
                    </div>
                )}

                {step === 2 && (
                    <div className="space-y-4">
                        <p className="text-text-muted text-sm">Uploadujte Excel fajl sa kodovima.</p>
                        <label className="w-full flex flex-col items-center justify-center border-2 border-dashed border-border rounded-lg py-10 cursor-pointer hover:border-primary transition-colors">
                            <span className="text-text-muted text-sm mb-2">Kliknite da odaberete fajl</span>
                            <span className="text-text-muted text-xs">.xlsx, .xls</span>
                            <input
                                type="file"
                                accept=".xlsx,.xls,.csv"
                                onChange={handleFileUpload}
                                className="hidden"
                            />
                        </label>
                        <button
                            onClick={() => setStep(1)}
                            className="w-full border border-border text-text-muted font-semibold rounded-lg py-3 hover:text-white transition-colors"
                        >
                            Nazad
                        </button>
                    </div>
                )}

                {step === 3 && (
                    <div className="space-y-4">
                        <p className="text-text-muted text-sm">Pronađeno <span className="text-white font-semibold">{codes.length}</span> kodova. Pregledajte prije slanja.</p>
                        <div className="max-h-60 overflow-y-auto border border-border rounded-lg divide-y divide-border">
                            {codes.map((code, i) => (
                                <div key={i} className="px-4 py-2 text-sm text-white font-mono">{code}</div>
                            ))}
                        </div>
                        <div className="flex gap-3">
                            <button
                                onClick={() => setStep(2)}
                                className="flex-1 border border-border text-text-muted font-semibold rounded-lg py-3 hover:text-white transition-colors"
                            >
                                Nazad
                            </button>
                            <button
                                onClick={handleImport}
                                disabled={loading}
                                className="flex-1 bg-primary hover:bg-primary-hover text-white font-semibold rounded-lg py-3 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? 'Slanje...' : 'Završi'}
                            </button>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
}