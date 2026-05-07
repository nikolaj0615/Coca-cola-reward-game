import { useState } from 'react';
import {createUserApi} from "../pages/dashboard/pages/users/users.api.ts";

interface CreateUserModalProps {
    onClose: () => void;
    onRefresh: () => void;
}

export default function CreateUserModal({ onClose, onRefresh }: CreateUserModalProps) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('admin');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await createUserApi({ name, email, password, role });
            onRefresh();
            onClose();
        } catch (err: any) {
            setError(err.response?.data?.message || 'Greška pri kreiranju korisnika.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />

            <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
                <div className="bg-surface border border-border rounded-2xl p-8 w-full max-w-md pointer-events-auto">

                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-white font-bold text-lg">Novi korisnik</h2>
                        <button onClick={onClose} className="text-text-muted hover:text-white transition-colors">✕</button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm text-text-muted mb-1">Ime</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primary"
                                placeholder="Ime i prezime"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm text-text-muted mb-1">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primary"
                                placeholder="email@poklon.ba"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm text-text-muted mb-1">Lozinka</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primary"
                                placeholder="Min. 8 karaktera"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm text-text-muted mb-1">Uloga</label>
                            <select
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primary"
                            >
                                <option value="admin">Admin</option>
                                <option value="administrator">Administrator</option>
                            </select>
                        </div>

                        {error && <p className="text-primary text-sm">{error}</p>}

                        <div className="flex gap-3 pt-2">
                            <button
                                type="button"
                                onClick={onClose}
                                className="flex-1 px-4 py-2.5 rounded-lg text-sm font-medium border border-border text-text-muted hover:text-white hover:bg-border transition-colors"
                            >
                                Odustani
                            </button>
                            <button
                                type="submit"
                                disabled={loading}
                                className="flex-1 px-4 py-2.5 rounded-lg text-sm font-medium bg-primary hover:bg-primary-hover text-white transition-colors disabled:opacity-50"
                            >
                                {loading ? 'Kreiranje...' : 'Kreiraj'}
                            </button>
                        </div>
                    </form>

                </div>
            </div>
        </>
    );
}