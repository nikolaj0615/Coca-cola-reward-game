import { useState } from 'react';
import {changePasswordApi} from "../api/auth.api.ts";

interface ChangePasswordProps {
    onSuccess: () => void;
}

export default function ChangePassword({ onSuccess }: ChangePasswordProps) {
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (newPassword !== confirmPassword) {
            setError('Lozinke se ne podudaraju.');
            return;
        }

        if (newPassword.length < 8) {
            setError('Lozinka mora imati minimum 8 karaktera.');
            return;
        }

        setLoading(true);
        try {
            await changePasswordApi(newPassword);
            localStorage.setItem('onboardingStep', 'mfa');
            onSuccess();
        } catch (err) {
            setError('Greška pri promjeni lozinke.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm text-text-muted mb-1">Nova lozinka</label>
                <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primary"
                    placeholder="Min. 8 karaktera"
                    required
                />
            </div>

            <div>
                <label className="block text-sm text-text-muted mb-1">Potvrdi lozinku</label>
                <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primary"
                    placeholder="Ponovite lozinku"
                    required
                />
            </div>

            {error && <p className="text-primary text-sm">{error}</p>}

            <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary hover:bg-primary-hover text-white font-semibold rounded-lg py-2.5 transition-colors disabled:opacity-50"
            >
                {loading ? 'Čuvanje...' : 'Promijeni lozinku'}
            </button>
        </form>
    );
}