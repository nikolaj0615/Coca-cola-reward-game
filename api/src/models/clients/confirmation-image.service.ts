import { Injectable } from '@nestjs/common';
import { createCanvas } from 'canvas';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class ConfirmationImageService {
    generate(data: {
        fullName: string;
        phone: string;
        documentNumber: string;
        city: string;
        address: string;
        postalCode: string;
        code: string;
    }): string {
        const width = 600;
        const height = 400;
        const canvas = createCanvas(width, height);
        const ctx = canvas.getContext('2d');

        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);

        ctx.fillStyle = '#cc0000';
        ctx.font = 'bold 28px Arial';
        ctx.fillText('Poruči Poklon - Potvrda', 40, 60);

        ctx.strokeStyle = '#cc0000';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(40, 75);
        ctx.lineTo(560, 75);
        ctx.stroke();

        ctx.fillStyle = '#333333';
        ctx.font = '18px Arial';

        const maskEnd = (value: string) =>
            value.slice(0, -3) + '***';

        const rows = [
            ['Ime i Prezime:', data.fullName],
            ['Telefon:', maskEnd(data.phone)],
            ['Broj dokumenta:', maskEnd(data.documentNumber)],
            ['Grad:', data.city],
            ['Adresa:', data.address],
            ['Poštanski broj:', data.postalCode],
            ['Dobitni kod:', data.code],
        ];

        rows.forEach(([label, value], i) => {
            ctx.fillStyle = '#888888';
            ctx.fillText(label, 40, 120 + i * 36);
            ctx.fillStyle = '#333333';
            ctx.fillText(value, 220, 120 + i * 36);
        });

        const fileName = `confirmation_${Date.now()}.png`;
        const uploadDir = path.join(process.cwd(), 'uploads', 'confirmations');

        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }

        const filePath = path.join(uploadDir, fileName);
        const buffer = canvas.toBuffer('image/png');
        fs.writeFileSync(filePath, buffer);

        return `/uploads/confirmations/${fileName}`;
    }
}