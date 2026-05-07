import {usePaginatedFetch} from "../../../../custom/usePaginatedFatch.ts";
import type {Codes} from "../../../../interfaces/codes.interface.ts";
import {getCodeApi} from "./codes.api.tsx";
import Pagination from "../../../../components/Pagination.tsx";
import ViewCodeModal from "../../../../components/ViewCodeModal.tsx";
import {useEffect, useState} from "react";
import ImportCodesModal from "../../../../components/ImportCodesModal.tsx";
import type {Gift} from "../../../../interfaces/client.interface.ts";
import {getGiftsApi} from "../home/home.api.ts";
import MfaVerifyModal from "../../../../components/MfaVerifyModal.tsx";

export default function Codes() {
    const { data: codes, page, totalPages, limit, total, setPage, setLimit ,refetch} = usePaginatedFetch<Codes>(getCodeApi);
    const masked = (value: string | undefined): string => {
        if (value!.length <= 3) return '***';
        return value!.slice(0, -3) + '***';
    };
    const [showViewCodeModal, setShowViewCodeModal] = useState(false);
    const [showImportModal, setShowImportModal] = useState(false);
    const [selectedCode, setSelectedCode] = useState<string | null>(null);
    const [showMfaModal, setShowMfaModal] = useState(false);

    const [gifts, setGifts] = useState<Gift[]>([]);

    useEffect(() => {
        getGiftsApi().then(r => setGifts(r.data));
    }, []);


    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-white">Kodovi</h1>
                <button
                    onClick={() => setShowImportModal(true)}
                    className="bg-primary hover:bg-primary-hover text-white font-semibold rounded-lg px-4 py-2.5 transition-colors"
                >
                    Import iz Excela
                </button>
            </div>

            <div className="bg-surface border border-border rounded-2xl overflow-hidden">
                <table className="w-full">
                    <thead>
                    <tr className="border-b border-border">
                        <th className="text-left px-6 py-4 text-text-muted text-sm font-medium">Naziv poklona</th>
                        <th className="text-left px-6 py-4 text-text-muted text-sm font-medium">Kod (Maskiran)</th>
                        <th className="text-left px-6 py-4 text-text-muted text-sm font-medium">Akcija</th>
                    </tr>
                    </thead>
                    <tbody>
                    {codes?.map((code) => (
                        <tr key={code.id} className="border-b border-border last:border-0 hover:bg-background transition-colors">
                            <td className="px-6 py-4 text-white">{code.gift.name}</td>
                            <td className="px-6 py-4  text-text-muted">{masked(code.code)}</td>
                            <td className="px-6 py-4">
                                <button onClick={() => {
                                    setSelectedCode(code.code);
                                    setShowMfaModal(true);
                                }} className="text-white hover:text-text-muted transition-colors">
                                    Pogledaj kod
                                </button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>

                <Pagination
                    page={page}
                    totalPages={totalPages}
                    limit={limit}
                    total={total}
                    onPageChange={setPage}
                    onLimitChange={(newLimit) => { setLimit(newLimit); setPage(1); }}
                />

            </div>

            {showViewCodeModal && selectedCode && (
                <ViewCodeModal
                    code={selectedCode}
                    onClose={() => setShowViewCodeModal(false)}
                />
            )}

            {showImportModal && (
                <ImportCodesModal
                    onClose={() => setShowImportModal(false)}
                    onSuccess={() => {
                        setShowImportModal(false);
                        refetch();
                    }}
                    gifts={gifts}
                />
            )}
            {showMfaModal && (
                <MfaVerifyModal
                    onSuccess={() => {
                        setShowMfaModal(false);
                        setShowViewCodeModal(true);
                    }}
                    onClose={() => setShowMfaModal(false)}
                />
            )}
        </div>
    )
}