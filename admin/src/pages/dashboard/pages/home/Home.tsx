import { getGiftsApi } from './home.api';
import type {GiftStats} from "../../../../interfaces/gift.interface.ts";
import {useFetch} from "../../../../custom/useFachHook.ts";



export default function Home() {
    const { data: gifts, loading, error } = useFetch<GiftStats[]>(getGiftsApi);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <p className="text-text-muted">Učitavanje...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center h-64">
                <p className="text-primary">{error}</p>
            </div>
        );
    }

    return (
        <div>
            <h1 className="text-2xl font-bold text-white mb-6">Statistika kodova</h1>

            <div className="bg-surface border border-border rounded-2xl overflow-hidden">
                <table className="w-full">
                    <thead>
                    <tr className="border-b border-border">
                        <th className="text-left px-6 py-4 text-text-muted text-sm font-medium">Naziv poklona</th>
                        <th className="text-left px-6 py-4 text-text-muted text-sm font-medium">Ukupno kodova</th>
                        <th className="text-left px-6 py-4 text-text-muted text-sm font-medium">Iskorištenih</th>
                        <th className="text-left px-6 py-4 text-text-muted text-sm font-medium">Slobodnih</th>
                    </tr>
                    </thead>
                    <tbody>
                    {gifts?.map((gift, index) => (
                        <tr
                            key={gift.id}
                            className={`border-b border-border last:border-0 ${
                                index % 2 === 0 ? 'bg-surface' : 'bg-background'
                            }`}
                        >
                            <td className="px-6 py-4 text-white font-medium">{gift.name}</td>
                            <td className="px-6 py-4 text-text-muted">{gift.total}</td>
                            <td className="px-6 py-4 text-primary">{gift.used}</td>
                            <td className="px-6 py-4 text-green-400">{gift.available}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}