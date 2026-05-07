import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {jwtDecode, } from "jwt-decode";
import type {JwtPayload} from "../../interfaces/JwtPayload.interface.ts";

const navItems = [
    { path: '/admin', label: 'Home' },
    { path: '/admin/users', label: 'Users' },
    { path: '/admin/clients', label: 'Clients' },
    { path: '/admin/codes', label: 'Codes' },
];

export default function Layout() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.clear();
        navigate('/login');
    };

    const token = localStorage.getItem('token');
    const decoded = token ? jwtDecode<JwtPayload>(token) : null;
    const role = decoded?.role;


    return (
        <div className="min-h-screen bg-background flex">
            <aside className="w-64 bg-surface border-r border-border flex flex-col">

                <div className="p-6 border-b border-border">
                    <h1 className="text-white font-bold text-lg">Poruči Poklon</h1>
                    <p className="text-text-muted text-xs mt-1">Admin panel</p>
                </div>

                <nav className="flex-1 p-4 space-y-1">
                    {navItems.filter(item=>item.path !== '/admin/users' || role === 'administrator')
                        .map((item) => (
                         <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === '/admin'}
                            className={({ isActive }) =>
                                `flex items-center px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                                    isActive
                                        ? 'bg-primary text-white'
                                        : 'text-text-muted hover:text-white hover:bg-border'
                                }`
                            }
                        >
                            {item.label}
                        </NavLink>
                    ))}
                </nav>

                <div className="p-4 border-t border-border">
                    <button
                        onClick={handleLogout}
                        className="w-full px-4 py-2.5 rounded-lg text-sm font-medium text-text-muted hover:text-white hover:bg-border transition-colors text-left"
                    >
                        Odjavi se
                    </button>
                </div>

            </aside>

            <main className="flex-1 p-8 overflow-auto">
                <Outlet />
            </main>

        </div>
    );
}