import type {Gift} from "./client.interface.ts";

export interface Codes {
    id: string;
    gift: Gift;
    code: string;
    isUsed?: boolean;
}