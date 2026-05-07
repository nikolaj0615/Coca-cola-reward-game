export interface Client {
    id: string;
    fullName: string;
    phone?: string;
    documentNumber?: string;
    address?: string;
    postalCode?: string;
    codeEntity: CodeEntity;
    createdAt: Date;
    termsAcceptedAt: Date;
    dataConfirmedAt: Date;
    city: string;
}

export interface CodeEntity {
    id: string;
    code: string;
    isUsed: boolean;
    gift: Gift;
}
export interface Gift {
    id: string;
    name: string;
}