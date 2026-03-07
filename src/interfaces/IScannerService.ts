import { Ticket } from '../models/Ticket';

export interface IScannerService {
    requestPermission(): Promise<boolean>;
    startScanning(onScanned: (ticket: Ticket) => void, userId: string): void;
    stopScanning(): void;
    isScanning(): boolean;
}
