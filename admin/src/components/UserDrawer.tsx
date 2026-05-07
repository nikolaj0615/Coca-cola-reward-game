import {useEffect, useState} from 'react';
import {deleteUserApi, resetMfa, updateUserApi} from "../pages/dashboard/pages/users/users.api.ts";

interface User {
    id: string;
    email: string;
    name: string | null;
    role: string;
    isMfaEnabled: boolean;
    isBlocked: boolean;
    lastLoginAt: string | null;
    lastLoginIp: string | null;
}

interface UserDrawerProps {
    user: User | null;
    onClose: () => void;
    onRefresh: () => void;
}

export default function UserDrawer({ user, onClose, onRefresh }: UserDrawerProps) {
    const [loading, setLoading] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [name, setName] = useState(user?.name || '');
    const [email, setEmail] = useState(user?.email || '');
    const [role, setRole] = useState(user?.role || 'admin');


    const handleBlock = async () => {
        setLoading(true);
        try {
            await updateUserApi(user!.id, { isBlocked: !user!.isBlocked });
            onRefresh();
            onClose();
        } finally {
            setLoading(false);
        }
    };

    const handleResetMfa = async () => {
        setLoading(true);
        try {
            await resetMfa(user!.id);
            onRefresh();
            onClose();
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!confirm('Da li ste sigurni da želite obrisati korisnika?')) return;
        setLoading(true);
        try {
            await deleteUserApi(user!.id);
            onRefresh();
            onClose();
        } finally {
            setLoading(false);
        }
    };

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await updateUserApi(user!.id, { name, email, role });
            onRefresh();
            onClose();
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (user) {
            setName(user.name || '');
            setEmail(user.email || '');
            setRole(user.role || 'admin');
        }
    }, [user]);

    if (!user) return null;


    return (
        <>
            <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />

            <div className="fixed right-0 top-0 h-full w-96 bg-surface border-l border-border z-50 flex flex-col">

                <div className="flex items-center justify-between p-6 border-b border-border">
                    <h2 className="text-white font-bold text-lg">
                        {isEditing ? 'Izmijeni korisnika' : 'Akcije korisnika'}
                    </h2>
                    <button onClick={onClose} className="text-text-muted hover:text-white transition-colors">✕</button>
                </div>

                {!isEditing && (
                    <div className="p-6 border-b border-border">
                        <p className="text-white font-medium">{user.name || '—'}</p>
                        <p className="text-text-muted text-sm mt-1">{user.email}</p>
                        <div className="flex gap-2 mt-3">
              <span className={`text-xs px-2 py-1 rounded-full ${
                  user.role === 'administrator' ? 'bg-primary/10 text-primary' : 'bg-border text-text-muted'
              }`}>
                {user.role === 'administrator' ? 'Administrator' : 'Admin'}
              </span>
                            <span className={`text-xs px-2 py-1 rounded-full ${
                                user.isBlocked ? 'bg-red-500/10 text-red-400' : 'bg-green-500/10 text-green-400'
                            }`}>
                {user.isBlocked ? 'Blokiran' : 'Aktivan'}
              </span>
                        </div>
                    </div>
                )}

                {isEditing ? (
                    <form onSubmit={handleUpdate} className="p-6 space-y-4 flex-1">
                        <div>
                            <label className="block text-sm text-text-muted mb-1">Ime</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primary"
                            />
                        </div>
                        <div>
                            <label className="block text-sm text-text-muted mb-1">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-background border border-border rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-primary"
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

                        <div className="flex gap-3 pt-2">
                            <button
                                type="button"
                                onClick={() => setIsEditing(false)}
                                className="flex-1 px-4 py-2.5 rounded-lg text-sm font-medium border border-border text-text-muted hover:text-white hover:bg-border transition-colors"
                            >
                                Odustani
                            </button>
                            <button
                                type="submit"
                                disabled={loading}
                                className="flex-1 px-4 py-2.5 rounded-lg text-sm font-medium bg-primary hover:bg-primary-hover text-white transition-colors disabled:opacity-50"
                            >
                                {loading ? 'Čuvanje...' : 'Sačuvaj'}
                            </button>
                        </div>
                    </form>
                ) : (
                    <div className="p-6 space-y-3 flex-1">
                        <button
                            onClick={() => setIsEditing(true)}
                            className="w-full px-4 py-2.5 rounded-lg text-sm font-medium border border-border text-white hover:bg-border transition-colors"
                        >
                            Izmijeni
                        </button>
                        <button
                            onClick={handleBlock}
                            disabled={loading}
                            className="w-full px-4 py-2.5 rounded-lg text-sm font-medium border border-border text-white hover:bg-border transition-colors disabled:opacity-50"
                        >
                            {user.isBlocked ? 'Odblokiraj korisnika' : 'Blokiraj korisnika'}
                        </button>
                        <button
                            onClick={handleResetMfa}
                            disabled={loading}
                            className="w-full px-4 py-2.5 rounded-lg text-sm font-medium border border-border text-white hover:bg-border transition-colors disabled:opacity-50"
                        >
                            Reset MFA
                        </button>
                        <button
                            onClick={handleDelete}
                            disabled={loading}
                            className="w-full px-4 py-2.5 rounded-lg text-sm font-medium border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-colors disabled:opacity-50"
                        >
                            Obriši korisnika
                        </button>
                    </div>
                )}

            </div>
        </>
    );
}