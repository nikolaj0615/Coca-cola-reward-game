import Pagination from "../../../../components/Pagination.tsx";
import {usePaginatedFetch} from "../../../../custom/usePaginatedFatch.ts";
import {getClientByIdApi, getClientsApi} from "./clients.api.tsx";
import type {Client} from "../../../../interfaces/client.interface.ts";
import ClientModal from "../../../../components/ClientModalDetail.tsx";
import {useState} from "react";
import MfaVerifyModal from "../../../../components/MfaVerifyModal.tsx";



export default function Clients() {
    const { data: clients, page, limit, total, totalPages, setPage, setLimit, } = usePaginatedFetch<Client>(getClientsApi);
    const [selectedClientId, setSelectedClientId] = useState<string | null>(null);
    const [selectedClient, setSelectedClient] = useState<Client | null>(null);
    const [ShowMfaModal, setShowMfaModal] = useState(false);
    const [ShowClientModal, setShowClientModal] = useState(false);

    const previewClientHandler = async () => {
        const response = await getClientByIdApi(selectedClientId!)
        setSelectedClient(response.data)
        setShowMfaModal(false)
        setShowClientModal(true)
    }
    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-white">Klijenti</h1>
            </div>

            <div className="bg-surface border border-border rounded-2xl overflow-hidden">
                <table className="w-full">
                    <thead>
                    <tr className="border-b border-border">
                        <th className="text-left px-6 py-4 text-text-muted text-sm font-medium">Ime i prezime</th>
                        <th className="text-left px-6 py-4 text-text-muted text-sm font-medium">Tip nagrade</th>
                        <th className="text-left px-6 py-4 text-text-muted text-sm font-medium">Kreiran</th>
                        <th className="text-left px-6 py-4 text-text-muted text-sm font-medium">Uslovi prihvaćeni</th>
                        <th className="text-left px-6 py-4 text-text-muted text-sm font-medium">Podaci potvrdjeni</th>
                        <th className="text-left px-6 py-4 text-text-muted text-sm font-medium">Grad</th>
                        <th className="text-left px-6 py-4 text-text-muted text-sm font-medium">Akcija</th>
                    </tr>
                    </thead>
                    <tbody>
                        {clients?.map((client) => (
                            <tr key={client.id} className="border-b border-border last:border-0 hover:bg-background transition-colors">
                                <td className="px-6 py-4 text-white">{client.fullName}</td>
                                <td className="px-6 py-4  text-text-muted">{client.codeEntity.gift.name}</td>
                                <td className="px-6 py-4 text-white">
                                    {new Date(client.createdAt).toLocaleDateString('bs-Ba')}
                                </td>
                                <td className="px-6 py-4 text-text-muted">{new Date(client.termsAcceptedAt).toLocaleDateString('bs-Ba')}</td>
                                <td className="px-6 py-4 text-white"> {new Date(client.dataConfirmedAt).toLocaleDateString('bs-Ba')} </td>
                                <td className="px-6 py-4 text-text-muted">
                                    {client.city}
                                </td>
                                <td className="px-6 py-4">
                                    <button onClick={() => {
                                        setSelectedClientId(client.id);
                                        setShowMfaModal(true);
                                    }}
                                            className="text-white hover:text-text-muted transition-colors">
                                        Pogledaj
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

            {ShowMfaModal && selectedClientId  &&
                <MfaVerifyModal onSuccess={previewClientHandler} onClose={()=>setShowMfaModal(false)} />
            }
            {ShowClientModal && selectedClient && (
                <ClientModal
                    client={selectedClient}
                    onClose={() => setShowClientModal(false)}
                />
            )}
        </div>
    );
}