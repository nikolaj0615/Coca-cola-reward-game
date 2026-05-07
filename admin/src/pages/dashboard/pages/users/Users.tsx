
import { getUsersApi } from './users.api';
import type {User} from "../../../../interfaces/user.interface.ts";
import {useState} from "react";
import UserDrawer from "../../../../components/UserDrawer.tsx";
import CreateUserModal from "../../../../components/CreateUserModal.tsx";
import Pagination from "../../../../components/Pagination.tsx";
import {usePaginatedFetch} from "../../../../custom/usePaginatedFatch.ts";


export default function Users() {
    const { data: users, loading, error, page, limit, total, totalPages, setPage, setLimit, refetch } = usePaginatedFetch<User>(getUsersApi);
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [showCreateModal, setShowCreateModal] = useState(false);


    if (loading) return <div className="flex items-center justify-center h-64"><p className="text-text-muted">Učitavanje...</p></div>;
    if (error) return <div className="flex items-center justify-center h-64"><p className="text-primary">{error}</p></div>;

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-white">Korisnici</h1>
                <button     onClick={() => setShowCreateModal(true)}  className="bg-primary hover:bg-primary-hover text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
                    + Novi korisnik
                </button>
            </div>

            <div className="bg-surface border border-border rounded-2xl overflow-hidden">
                <table className="w-full">
                    <thead>
                    <tr className="border-b border-border">
                        <th className="text-left px-6 py-4 text-text-muted text-sm font-medium">Email</th>
                        <th className="text-left px-6 py-4 text-text-muted text-sm font-medium">Name</th>
                        <th className="text-left px-6 py-4 text-text-muted text-sm font-medium">Zadnja prijava</th>
                        <th className="text-left px-6 py-4 text-text-muted text-sm font-medium">Zadnja IP</th>
                        <th className="text-left px-6 py-4 text-text-muted text-sm font-medium">MFA status</th>
                        <th className="text-left px-6 py-4 text-text-muted text-sm font-medium">Uloga</th>
                        <th className="text-left px-6 py-4 text-text-muted text-sm font-medium">Akcije</th>
                    </tr>
                    </thead>
                    <tbody>
                    {users?.map((user) => (
                        <tr key={user.id} className="border-b border-border last:border-0 hover:bg-background transition-colors">
                            <td className="px-6 py-4 text-white">{user.email}</td>
                            <td className="px-6 py-4 text-white">{user.name}</td>
                            <td className="px-6 py-4 text-text-muted">
                                {user.lastLoginAt ? new Date(user.lastLoginAt).toLocaleDateString('bs-BA') : '—'}
                            </td>
                            <td className="px-6 py-4 text-text-muted">{user.lastLoginIp || '—'}</td>
                            <td className="px-6 py-4">
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      user.isMfaEnabled ? 'bg-green-500/10 text-green-400' : 'bg-border text-text-muted'
                  }`}>
                    {user.isMfaEnabled ? 'Aktivan' : 'Neaktivan'}
                  </span>
                            </td>
                            <td className="px-6 py-4">
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      user.role === 'administrator' ? 'bg-primary/10 text-primary' : 'bg-border text-text-muted'
                  }`}>
                    {user.role === 'administrator' ? 'Administrator' : 'Admin'}
                  </span>
                            </td>
                            <td className="px-6 py-4">
                                <button onClick={() => setSelectedUser(user)}
                                        className="text-text-muted hover:text-white transition-colors">
                                    ☰
                                </button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>

            </div>
            <Pagination
                page={page}
                totalPages={totalPages}
                limit={limit}
                total={total}
                onPageChange={setPage}
                onLimitChange={(newLimit) => { setLimit(newLimit); setPage(1); }}
            />
            <UserDrawer
                user={selectedUser}
                onClose={() => setSelectedUser(null)}
                onRefresh={() => refetch?.()}
            />

            {showCreateModal &&(
                <CreateUserModal onClose={()=> setShowCreateModal(false)} onRefresh={() => refetch?.()}/>
            )}
        </div>
    );
}