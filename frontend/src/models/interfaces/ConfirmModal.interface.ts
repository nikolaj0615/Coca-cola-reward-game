export interface ConfirmModalProps {
    formData: {
        fullName: string;
        phone: string;
        documentNumber: string;
        city: string;
        address: string;
        postalCode: string;
        code: string;
    };
    termsTimestamp: string | null;
    onConfirm: (dataConfirmedAt: Date) => Promise<void>;
    onEdit: () => void;
}