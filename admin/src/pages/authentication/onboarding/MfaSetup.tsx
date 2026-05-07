import { useState, useEffect } from 'react';
import {setupMfaApi, verifyMfaApi} from "../api/auth.api.ts";

export default function MfaSetup({ onSuccess }: { onSuccess: () => void }) {
    const [qrCode, setQrCode] = useState('');
    const [token, setToken] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [loadingQr, setLoadingQr] = useState(true);

    useEffect(() => {
        const fetchQrCode = async () => {
            try {
                const response = await setupMfaApi();
                setQrCode(response.data.qrCode);
            } catch (err) {
                setError('Greška pri učitavanju QR koda.');
            } finally {
                setLoadingQr(false);
            }
        };
        fetchQrCode();
    }, []);

    const handleVerify = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await verifyMfaApi(token);
            localStorage.setItem('onboardingStep', 'done');
            onSuccess();
        } catch (err) {
            setError('Neispravan kod. Pokušajte ponovo.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-4">
            <div className="flex justify-center">
                {loadingQr ? (
                    <div className="w-48 h-48 bg-background border border-border rounded-lg flex items-center justify-center">
                        <p className="text-text-muted text-sm">Učitavanje...</p>
                    </div>
                ) : (
                    <img src={qrCode} alt="QR kod" className="w-48 h-48 rounded-lg" />
                )}
            </div>

            <p className="text-text-muted text-sm text-center">
                Skenirajte QR kod u Google Authenticatoru pa unesite 6-cifrani kod.
            </p>

            <form onSubmit={handleVerify} className="space-y-4">
                <div>
                    <label className="block text-sm text-text-muted mb-1">Verifikacioni kod</label>
                    <input
                        type="text"
                        value={token}
                        onChange={(e) => setToken(e.target.value)}
                        className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primary text-center tracking-widest"
                        placeholder="000000"
                        maxLength={6}
                        required
                    />
                </div>

                {error && <p className="text-primary text-sm">{error}</p>}

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-primary hover:bg-primary-hover text-white font-semibold rounded-lg py-2.5 transition-colors disabled:opacity-50"
                >
                    {loading ? 'Verifikacija...' : 'Potvrdi'}
                </button>
            </form>
        </div>
    );
}