import { Ticket } from '../models/Ticket';
import { LotteryManager } from './LotteryManager';
import { LotteryFactory } from '../factories/LotteryFactory';
import { TicketStatus } from '../enums/TicketStatus';
import { PrizeTier, MatchingRule } from '../types/MatchingRule';

export class Validator {
    private static instance: Validator | null = null;
    private lotteryManager: LotteryManager;

    private constructor() {
        this.lotteryManager = LotteryManager.getInstance();
    }

    public static getInstance(): Validator {
        if (!Validator.instance) {
            Validator.instance = new Validator();
        }
        return Validator.instance;
    }

    public async validate(ticket: Ticket): Promise<void> {
        // Scenario 1: Invalid QR
        const rawData = ticket.getRawQRData();
        const barcodeMatch = rawData.match(/\d{15}/);
        if (!barcodeMatch) {
            console.log('Validator: Scenario 1 - Invalid QR. No 15 digit barcode.');
            throw new Error('Invalid lottery ticket: Does not contain a valid 15-digit barcode.');
        }

        const drawData = await this.lotteryManager.getDrawData(ticket.getLotteryType(), ticket.getDrawNumber());

        if (!drawData) {
            // If the draw is not yet in the DB at all, assume it's due
            console.log('Validator: Scenario 4 - Draw Due. (null from DB)');
            await this.lotteryManager.handleNewScan(ticket);
            return;
        }

        // Parse the draw date robustly, handling both 'YYYY-MM-DD' and full ISO strings
        let year: number, month: number, date: number;

        if (drawData.date && drawData.date.includes('T')) {
            const tempDate = new Date(drawData.date);
            year = tempDate.getFullYear();
            month = tempDate.getMonth() + 1;
            date = tempDate.getDate();
        } else if (drawData.date) {
            const parts = drawData.date.split('-');
            year = parseInt(parts[0], 10);
            month = parseInt(parts[1], 10);
            date = parseInt(parts[2], 10);
        } else {
            throw new Error('Draw data is missing a valid date field.');
        }

        const pad = (n: number) => n.toString().padStart(2, '0');
        // Define draw happening at exactly 10:00 PM (22:00) Sri Lanka Time (UTC+05:30)
        const drawHappenedAt = new Date(`${year}-${pad(month)}-${pad(date)}T22:00:00+05:30`);
        
        const now = new Date();
        const sixMonthsAgo = new Date(now);
        sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

        // 1 - check whether the lottery is expired
        if (drawHappenedAt < sixMonthsAgo) {
            console.log('Validator: Scenario 2 - Expired. Draw date is > 6 months.');
            throw new Error('This lottery ticket has expired (the draw date is older than 6 months).');
        }

        // 2 - if not check whether the draw has happened by comparing the draw date with todays date.
        // Assuming the draw results are fully out and checkable EXACTLY at 10:00 PM LK time.
        if (drawHappenedAt > now) {
            // 4 - if the draw is due run the normal flow of saving it in db for later checking.
            console.log('Validator: Scenario 4 - Draw Due. Time is before 10PM LK on drawDate.');
            await this.lotteryManager.handleNewScan(ticket);
            return;
        }

        console.log('Validator: Scenario 3 - In-place result active!');

        // 3 - if the draw has happened, run the in place result.
        // Pass the exactly formulated draw date object to the lottery class
        const lotteryLogic = LotteryFactory.createLottery(ticket.getLotteryType(), ticket.getDrawNumber().toString(), drawHappenedAt);
        const rule = lotteryLogic.getMatchingRule();

        const scannedNumbers = ticket.getScannedNumbers().map(n => parseInt(n));
        const scannedLetter = ticket.getScannedLetter();
        const scannedSpecialComponent = ticket.getScannedSpecialComponent();

        const winningNumbers: number[] = drawData.numbers || [];
        const winningLetter: string | null = drawData.letter || null;
        const winningSpecialComponent: string | null = drawData.winning_special_component || null;

        const { matchedCount, isLetterMatched, isSpecialMatched } = this.calculateMatches(
            rule, scannedNumbers, scannedLetter, scannedSpecialComponent,
            winningNumbers, winningLetter, winningSpecialComponent
        );

        const winAmount = this.calculatePrize(rule, matchedCount, isLetterMatched, isSpecialMatched);

        if (winAmount > 0) {
            ticket.markAsChecked(TicketStatus.WIN, winAmount);
        } else {
            ticket.markAsChecked(TicketStatus.NO_WIN, 0);
        }

        // Add ticket table entry after checking
        await this.lotteryManager.handleNewScan(ticket);
    }

    private calculateMatches(
        rule: MatchingRule,
        scannedNumbers: number[], scannedLetter: string | null, scannedSpecialComponent: string | null,
        winningNumbers: number[], winningLetter: string | null, winningSpecialComponent: string | null
    ) {
        let matchedCount = 0;

        if (rule.positional) {
            for (let i = 0; i < rule.totalNumbers; i++) {
                if (scannedNumbers[i] === winningNumbers[i]) {
                    matchedCount++;
                }
            }
        } else {
            const unmatchedWinning = [...winningNumbers];
            for (const num of scannedNumbers) {
                const idx = unmatchedWinning.indexOf(num);
                if (idx !== -1) {
                    matchedCount++;
                    unmatchedWinning.splice(idx, 1);
                }
            }
        }

        const isLetterMatched = rule.hasLetter && scannedLetter !== null && scannedLetter === winningLetter;
        const isSpecialMatched = rule.hasSpecialComponent && scannedSpecialComponent !== null && scannedSpecialComponent === winningSpecialComponent;

        return { matchedCount, isLetterMatched, isSpecialMatched };
    }

    private calculatePrize(rule: MatchingRule, matchedCount: number, isLetterMatched: boolean, isSpecialMatched: boolean): number {
        // Iterate through prize tiers and find highest match
        for (const tier of rule.prizeTiers) {
            const numberReqMet = tier.matchedNumbers === matchedCount;
            const letterReqMet = rule.hasLetter ? (tier.letterMatched === isLetterMatched) : true;
            const specialReqMet = rule.hasSpecialComponent ? (tier.specialComponentMatched === isSpecialMatched) : true;

            if (numberReqMet && letterReqMet && specialReqMet) {
                return tier.prizeAmount;
            }
        }

        // Fallback for letter only prize
        if (rule.hasLetter && isLetterMatched && matchedCount === 0 && !isSpecialMatched) {
            return rule.letterOnlyPrize;
        }

        return 0;
    }
}
