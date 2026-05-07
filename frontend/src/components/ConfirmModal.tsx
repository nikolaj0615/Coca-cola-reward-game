import {useState} from "react";
import type {ConfirmModalProps} from "../models/interfaces/ConfirmModal.interface.ts";

export default function ConfirmModal({ formData, termsTimestamp, onConfirm, onEdit }: ConfirmModalProps) {
    const [confirmChecked, setConfirmChecked] = useState(false);
    const [confirmTimestamp, setConfirmTimestamp] = useState<string | null>(null);

    const handleConfirmCheck = (e: React.ChangeEvent<HTMLInputElement>) => {
        setConfirmChecked(e.target.checked);
        if (e.target.checked) {
            setConfirmTimestamp(new Date().toLocaleString('bs-BA'));
        } else {
            setConfirmTimestamp(null);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
            <div className="bg-surface border border-border rounded-2xl p-8 w-full max-w-lg shadow-lg">
                <h2 className="text-xl font-bold text-text mb-6">Da li su uneseni podaci ispravni?</h2>

                <div className="space-y-2 text-sm text-text mb-6">
                    <div className="flex justify-between">
                        <span className="text-text-muted">Ime i Prezime</span>
                        <span>{formData.fullName}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-text-muted">Telefon</span>
                        <span>{formData.phone}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-text-muted">Broj dokumenta</span>
                        <span>{formData.documentNumber}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-text-muted">Grad</span>
                        <span>{formData.city}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-text-muted">Adresa</span>
                        <span>{formData.address}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-text-muted">Poštanski broj</span>
                        <span>{formData.postalCode}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-text-muted">Dobitni kod</span>
                        <span>{formData.code}</span>
                    </div>
                </div>

                {termsTimestamp && (
                    <p className="text-xs text-text-muted mb-4">
                        Uslovi prihvaćeni: {termsTimestamp}
                    </p>
                )}

                <div className="flex items-start gap-3 mb-6">
                    <input
                        type="checkbox"
                        id="confirmCheck"
                        checked={confirmChecked}
                        onChange={handleConfirmCheck}
                        className="mt-0.5 accent-primary"
                    />
                    <label htmlFor="confirmCheck" className="text-sm text-text-muted">
                        Podaci su ispravno uneseni
                        {confirmTimestamp && (
                            <span className="block text-xs mt-0.5">{confirmTimestamp}</span>
                        )}
                    </label>
                </div>

                <div className="flex gap-3">
                    <button
                        onClick={() => onConfirm(new Date(confirmTimestamp!))}
                        disabled={!confirmChecked}
                        className="flex-1 bg-primary hover:bg-primary-hover text-white font-semibold rounded-lg py-3 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        NASTAVI
                    </button>
                    <button
                        onClick={onEdit}
                        disabled={confirmChecked}
                        className="flex-1 border border-border text-text font-semibold rounded-lg py-3 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        IZMIJENI
                    </button>
                </div>
            </div>
        </div>
    );
}