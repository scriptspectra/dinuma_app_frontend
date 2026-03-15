import { LotteryType } from '../enums/LotteryType';
import { TicketStatus } from '../enums/TicketStatus';
import { Ticket } from '../models/Ticket'; //To-be implemented

export class Parser {
    private static instance: Parser | null = null;

    private static readonly CODE_MAP: Record<string, LotteryType> = {
        '0800': LotteryType.MAHAJANA_SAMPATHA,
        '0810': LotteryType.GOVISETHA,
        '0830': LotteryType.DHANA_NIDHANAYA,
        '0840': LotteryType.MEGA_POWER,
        '0860': LotteryType.SUBA_DAWASAK,
    };

    private constructor() { }

    public static getInstance(): Parser {
        if (!Parser.instance) {
            Parser.instance = new Parser();
        }
        return Parser.instance;
    }

    public parse(rawData: string, userId: string): Ticket {
        const type = this.detectType(rawData);
        const numbers = this.extractNumbers(rawData, type);
        const letter = this.extractLetter(rawData);
        const specialComponent = this.extractSpecialComponent(rawData, type);
        const drawNumber = parseInt(this.extractDrawNumber(rawData));

        const barcodeMatch = rawData.match(/\d{15}/);
        const ticketId = barcodeMatch ? barcodeMatch[0] : Date.now().toString();

        return new Ticket(
            ticketId,
            userId,
            type,
            drawNumber,
            numbers,
            letter,
            specialComponent,
            rawData,
            new Date(),
            TicketStatus.PENDING,
            0
        );
    }

    private detectType(rawData: string): LotteryType {
        const barcodeMatch = rawData.match(/\d{15}/);
        if (!barcodeMatch) {
            throw new Error('Invalid QR data: no 15-digit barcode found.');
        }

        const lotteryCode = barcodeMatch[0].substring(0, 4);
        const type = Parser.CODE_MAP[lotteryCode];

        if (!type) {
            throw new Error(`Unknown lottery code: ${lotteryCode}`);
        }

        return type;
    }

    private extractNumbers(rawData: string, type: LotteryType): string[] {
        let pattern: RegExp;

        switch (type) {
            case LotteryType.GOVISETHA:
                pattern = /\t[A-Za-z]\t(\d+)\t(\d+)\t(\d+)\t(\d+)\t/;
                break;

            case LotteryType.DHANA_NIDHANAYA:
                pattern = /\t[A-Za-z]\t(\d+)\t(\d+)\t(\d+)\t(\d+)\t/;
                break;

            default:
                pattern = /\t[A-Za-z]\t(\d+)\t(\d+)\t(\d+)\t(\d+)/;
                break;
        }

        const match = rawData.match(pattern);
        if (!match) {
            throw new Error('Failed to extract numbers from QR data.');
        }

        return match.slice(1);
    }

    private extractLetter(rawData: string): string | null {
        const match = rawData.match(/\t([A-Za-z])\t\d+\t/);
        return match ? match[1] : null;
    }

    private extractSpecialComponent(rawData: string, type: LotteryType): string | null {
        switch (type) {
            case LotteryType.DHANA_NIDHANAYA:
                //TO-DO
                return null;

            case LotteryType.MEGA_POWER:
                //TO-DO
                return null;

            case LotteryType.SUBA_DAWASAK:
                //TO-DO
                return null;

            default:
                return null;
        }
    }

    private extractDrawNumber(rawData: string): string {
        const barcodeMatch = rawData.match(/\d{15}/);
        if (!barcodeMatch) {
            throw new Error('Invalid QR data: no 15-digit barcode found.');
        }

        return barcodeMatch[0].substring(4, 8);
    }
}
