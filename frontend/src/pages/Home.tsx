import { useState } from 'react';
import {registerClientApi, validateCodeApi} from "./api/home.api.ts";
import gradovi from '../assets/gradoviBih.json';
import ConfirmModal from "../components/ConfirmModal.tsx";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

import { toast } from 'react-toastify';
import SuccessModal from "../components/SuccessModal.tsx";

export default function Home() {
    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        documentNumber: '',
        city: '',
        address: '',
        postalCode: '',
        code: '',
    });

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [termsAccepted, setTermsAccepted] = useState(false);
    const [codeValid, setCodeValid] = useState<boolean | null>(null);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [loading, setLoading] = useState(false);
    const [termsTimestamp, setTermsTimestamp] = useState<string | null>(null);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const navigate = useNavigate();

    const validate = () => {
        const newErrors: Record<string, string> = {};

        if (!validateFullName(formData.fullName)) {
            newErrors.fullName = 'Unesite ispravno ime i prezime.';
        }
        if (!validatePhone(formData.phone)) {
            newErrors.phone = 'Format: +387 6X XXX XXX' ;
        }
        if (formData.documentNumber.length < 6) {
            newErrors.documentNumber = 'Unesite ispravan broj dokumenta.';
        }
        if (!formData.city) {
            newErrors.city = 'Odaberite grad.';
        }
        if (formData.address.length < 5) {
            newErrors.address = 'Unesite ispravnu adresu.';
        }
        if (!formData.postalCode) {
            newErrors.postalCode = 'Odaberite poštanski broj.';
        }
        if (!codeValid) {
            newErrors.code = 'Kod nije validan ili je već iskorišten.';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const validatePhone = (phone: string): boolean => {
        const parts = phone.split(' ');
        if (parts.length !== 4) return false;
        if (parts[0] !== '+387') return false;
        if (parts[1].length !== 2) return false;
        if (parts[1][0] !== '6') return false;
        if (isNaN(Number(parts[1][1]))) return false;
        if (parts[2].length !== 3) return false;
        if (isNaN(Number(parts[2]))) return false;
        if (parts[3].length !== 3) return false;
        if (isNaN(Number(parts[3]))) return false;
        return true;
    };

    const validateFullName = (name: string): boolean => {
        if (name.length < 3) return false;
        const allowed = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ čćžšđČĆŽŠĐ';
        for (const char of name) {
            if (!allowed.includes(char)) return false;
        }
        return true;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            setShowConfirmModal(true);
        }
    };

    const handleCodeBlur = async () => {
        if (!formData.code) return;
        try {
            await validateCodeApi(formData.code);
            setCodeValid(true);
            setErrors({ ...errors, code: '' });
        } catch (err: any) {
            setCodeValid(false);
            setErrors({ ...errors, code: err.response?.data?.message || 'Kod nije validan.' });
        }
    };

    const handleTermsChecked =(e:React.ChangeEvent<HTMLInputElement>)=>{
        setTermsAccepted(e.target.checked);
        if (e.target.checked) {
            setTermsTimestamp(new Date().toLocaleString('bs-BA'));
        } else {
            setTermsTimestamp(null);
        }
    }

    const handleRegister = async (dataConfirmedAt: Date)=>{
        setLoading(true);
        try{
         const response = await registerClientApi({
             ...formData,
             termsAcceptedAt:new Date(termsTimestamp!),
             dataConfirmedAt,
         })
            const imageUrl = response.data.confirmationImageUrl

            const imageResponse = await fetch(`http://localhost:3000${imageUrl}`)
            const blob = await imageResponse.blob();
            const blobUrl = URL.createObjectURL(blob);

            const link=document.createElement('a');
            link.href = blobUrl;
            link.download = 'potvrda.png';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            setShowConfirmModal(false);
            setShowSuccessModal(true)
        }catch(err){
            const message = axios.isAxiosError(err)
                ? err.response?.data?.message
                : null;
            toast.error(message || 'Došlo je do greške. Pokušajte ponovo.');
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen flex flex-col items-center justify-center  bg-background py-12 px-4">
            <div className="w-full max-w-lg mx-auto">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-primary">Poruči Poklon</h1>
                    <p className="text-text-muted mt-2">Unesite vaše podatke za prijavu u nagradnu igru</p>
                </div>

                <div className="bg-surface border border-border rounded-2xl p-8 shadow-sm">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-text mb-1">Ime i Prezime</label>
                            <input
                                type="text"
                                value={formData.fullName}
                                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                                className="w-full border border-border rounded-lg px-4 py-2.5 text-text focus:outline-none focus:border-primary"
                                placeholder=""
                            />
                            {errors.fullName && <p className="text-primary text-xs mt-1">{errors.fullName}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-text mb-1">Broj telefona</label>
                            <input
                                type="text"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                className="w-full border border-border rounded-lg px-4 py-2.5 text-text focus:outline-none focus:border-primary"
                                placeholder="+387 6X XXX XXX"
                            />
                            {errors.phone && <p className="text-primary text-xs mt-1">{errors.phone}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-text mb-1">Broj ličnog dokumenta</label>
                            <input
                                type="text"
                                value={formData.documentNumber}
                                onChange={(e) => setFormData({ ...formData, documentNumber: e.target.value })}
                                className="w-full border border-border rounded-lg px-4 py-2.5 text-text focus:outline-none focus:border-primary"
                            />
                            {errors.documentNumber && <p className="text-primary text-xs mt-1">{errors.documentNumber}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-text mb-1">Grad</label>
                            <select
                                value={formData.city}
                                onChange={(e) => setFormData({ ...formData, city: e.target.value, postalCode: '' })}
                                className="w-full border border-border rounded-lg px-4 py-2.5 text-text focus:outline-none focus:border-primary appearance-none"
                            >
                                <option value="">Odaberite grad</option>
                                {gradovi.map((grad)=>(
                                    <option key={grad.naziv} value={grad.naziv}>
                                        {grad.naziv}
                                    </option>
                                ))}
                            </select>
                            {errors.city && <p className="text-primary text-xs mt-1">{errors.city}</p>}
                        </div>



                        <div>
                            <label className="block text-sm font-medium text-text mb-1">Poštanski broj</label>
                            <select
                                value={formData.postalCode}
                                onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                                disabled={!formData.city}
                                className="w-full border border-border rounded-lg px-4 py-2.5 text-text appearance-none focus:outline-none focus:border-primary disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <option value="">Odaberite poštanski broj</option>
                                {(() => {
                                    const odabraniGrad = gradovi.find((g) => g.naziv === formData.city);
                                    return odabraniGrad?.poste.map((posta) => (
                                        <option key={posta.postanski_broj} value={posta.postanski_broj}>
                                            {posta.naziv} – {posta.postanski_broj}
                                        </option>
                                    ));
                                })()}
                            </select>
                            {errors.postalCode && <p className="text-primary text-xs mt-1">{errors.postalCode}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-text mb-1">Adresa</label>
                            <input
                                type="text"
                                value={formData.address}
                                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                className="w-full border border-border rounded-lg px-4 py-2.5 text-text focus:outline-none focus:border-primary"
                                placeholder="Ulica i broj"
                            />
                            {errors.address && <p className="text-primary text-xs mt-1">{errors.address}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-text mb-1">Dobitni kod</label>
                            <div className="relative">
                                <input
                                    type="text"
                                    value={formData.code}
                                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                                    className={`w-full border rounded-lg px-4 py-2.5 text-text focus:outline-none ${
                                        codeValid === true ? 'border-green-500' : codeValid === false ? 'border-primary' : 'border-border focus:border-primary'
                                    }`}
                                    placeholder="Unesite dobitni kod"
                                    onBlur={handleCodeBlur}
                                />
                                {codeValid === true && <span className="absolute right-3 top-3 text-green-500">✓</span>}
                            </div>
                            {errors.code && <p className="text-primary text-xs mt-1">{errors.code}</p>}
                        </div>

                        <div className="flex items-start gap-3 pt-2">
                            <input
                                type="checkbox"
                                id="terms"
                                checked={termsAccepted}
                                onChange={handleTermsChecked}
                                className="mt-0.5 accent-primary"
                            />
                            <label htmlFor="terms" className="text-sm text-text-muted">
                                Prihvatam{' '}
                                <span className="underline cursor-pointer text-primary">uslove korišćenja</span>
                            </label>
                        </div>

                        <button
                            type="submit"
                            disabled={!termsAccepted || loading}
                            className="w-full bg-primary hover:bg-primary-hover text-white font-semibold rounded-lg py-3 transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                        >
                            {loading ? 'Slanje...' : 'Prijavi se'}
                        </button>

                    </form>
                </div>

                {showConfirmModal && (
                    <ConfirmModal
                        formData={formData}
                        termsTimestamp={termsTimestamp}
                        onConfirm={handleRegister}
                        onEdit={() => {
                            setShowConfirmModal(false);
                        }}
                    />
                )}

                {showSuccessModal && (
                    <SuccessModal
                        onFinish={() => navigate('/hvala')}
                    />
                )}



            </div>

        </div>
    );
}