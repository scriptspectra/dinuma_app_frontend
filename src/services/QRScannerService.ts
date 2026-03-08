import { Camera } from 'expo-camera';
import { IScannerService } from '../interfaces/IScannerService';
import { Ticket } from '../models/Ticket';
import { Parser } from '../singletons/Parser';


export class QRScannerService implements IScannerService {
    private _isScanning: boolean = false;
    private _lastScannedData: string | null = null;
    private _onScannedCallback: ((ticket: Ticket) => void) | null = null;
    private _onErrorCallback: ((error: Error) => void) | null = null;
    private _userId: string = '';

    public setOnError(callback: (error: Error) => void): void {
        this._onErrorCallback = callback;
    }

    public async requestPermission(): Promise<boolean> {
        const { status } = await Camera.requestCameraPermissionsAsync();
        return status === 'granted';
    }

    public startScanning(
        onScanned: (ticket: Ticket) => void,
        userId: string
    ): void {
        this._isScanning = true;
        this._lastScannedData = null;
        this._onScannedCallback = onScanned;
        this._userId = userId;
    }


    public stopScanning(): void {
        this._isScanning = false;
        this._lastScannedData = null;
        this._onScannedCallback = null;
    }


    public isScanning(): boolean {
        return this._isScanning;
    }

    public handleBarcodeScan(rawData: string): void {
        if (!this._isScanning || !this._onScannedCallback) {
            return;
        }

        if (rawData === this._lastScannedData) {
            return;
        }

        this._lastScannedData = rawData;

        try {
            const parser = Parser.getInstance();
            const ticket = parser.parse(rawData, this._userId);
            this._onScannedCallback(ticket);
        } catch (error) {
            if (this._onErrorCallback && error instanceof Error) {
                this._onErrorCallback(error);
            }
        }
    }
}
