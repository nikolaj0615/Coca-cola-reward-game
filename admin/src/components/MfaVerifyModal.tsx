
import { useState } from 'react';
import {verifyMfaCodeApi} from "../pages/authentication/api/auth.api.ts";

interface MfaVerifyModalProps {
    onSuccess: () => void;
    onClose: () => void;
}

export default function MfaVerifyModal({ onSuccess, onClose }: MfaVerifyModalProps) {
    const [code, setCode] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleVerify = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await verifyMfaCodeApi(code)
            onSuccess();
        } catch (err) {
            setError('Neispravan kod. Pokušajte ponovo.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
            <div className="bg-surface border border-border rounded-2xl p-8 w-full max-w-sm shadow-lg">
                <h2 className="text-xl font-bold text-white mb-2">MFA Verifikacija</h2>
                <p className="text-text-muted text-sm mb-6">
                    Unesite 6-cifrani kod iz Microsoft Authenticatora.
                </p>

                <form onSubmit={handleVerify} className="space-y-4">
                    <input
                        type="text"
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primary text-center tracking-widest"
                        placeholder="000000"
                        maxLength={6}
                        autoFocus
                    />

                    {error && <p className="text-primary text-sm">{error}</p>}

                    <div className="flex gap-3">
                        <button
                            type="submit"
                            disabled={loading || code.length !== 6}
                            className="flex-1 bg-primary hover:bg-primary-hover text-white font-semibold rounded-lg py-2.5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? 'Provjera...' : 'Potvrdi'}
                        </button>
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 border border-border text-text-muted font-semibold rounded-lg py-2.5 transition-colors hover:text-white"
                        >
                            Otkaži
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}