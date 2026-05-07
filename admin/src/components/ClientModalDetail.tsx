
import type { Client } from '../interfaces/client.interface';

interface ClientModalProps {
    client: Client;
    onClose: () => void;
}

const masked = (value: string | undefined): string => {
    if (value!.length <= 3) return '***';
    return value!.slice(0, -4) + '****';
};

export default function ClientModal({ client, onClose }: ClientModalProps) {
    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center px-4">
            <div className="bg-surface border border-border rounded-2xl p-8 w-full max-w-lg shadow-lg">

                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-white">Detalji klijenta</h2>
                    <button onClick={onClose} className="text-text-muted hover:text-white">✕</button>
                </div>

                <div className="space-y-3 mb-6 text-white">
                    <h2>Ime: {client.fullName}</h2>
                    <h2>Broj Telefona: {masked(client.phone)}</h2>
                    <h2>Broj Ličnog dokumenta: {masked(client.documentNumber)}</h2>
                    <h2>Adresa: {client.address}</h2>
                    <h2>Poštanski broj: {client.postalCode}</h2>
                    <h2>Grad: {client.city}</h2>
                    <h2>Tip poklona: {client.codeEntity.gift.name}</h2>
                    <h2>Datum kreiranja: {new Date(client.createdAt).toLocaleDateString('bs-Ba')}</h2>
                    <h2>Datum prihvatanja uslova: {new Date(client.termsAcceptedAt).toLocaleDateString('bs-Ba')}</h2>
                </div>

                <button
                    onClick={onClose}
                    className="w-full border border-border text-text-muted font-semibold rounded-lg py-2.5 hover:text-white transition-colors"
                >
                    Zatvori
                </button>

            </div>
        </div>
    );
}