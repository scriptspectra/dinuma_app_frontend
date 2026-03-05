

import { MatchingRule } from '../../types/MatchingRule';
import { LotteryBase } from '../LotteryBase';

export class DhanaNidhanaya extends LotteryBase {
    constructor(id: string, drawNumber: string, drawDate: Date) {
        super(id, 'DhanaNidhanaya', drawNumber, drawDate);
    }

    public getMatchingRule(): MatchingRule {
        return {
            totalNumbers: 4,
            hasLetter: true,
            hasSpecialComponent: false,
            positional: false,
            prizeTiers: [
                { matchedNumbers: 4, letterMatched: true,  specialComponentMatched: false, prizeAmount: 104_556_873, prizeType: 'CASH', prizeDescription: 'Rs. 104,556,873.36', tierLabel: 'Super Prize' },
                { matchedNumbers: 4, letterMatched: false, specialComponentMatched: false, prizeAmount: 2_000_000,  prizeType: 'CASH', prizeDescription: 'Rs. 2,000,000.00',   tierLabel: '1st Prize' },
                { matchedNumbers: 3, letterMatched: true,  specialComponentMatched: false, prizeAmount: 250_000,    prizeType: 'CASH', prizeDescription: 'Rs. 250,000.00',      tierLabel: '2nd Prize' },
                { matchedNumbers: 3, letterMatched: false, specialComponentMatched: false, prizeAmount: 5_000,      prizeType: 'CASH', prizeDescription: 'Rs. 5,000.00',        tierLabel: '3rd Prize' },
                { matchedNumbers: 2, letterMatched: true,  specialComponentMatched: false, prizeAmount: 2_000,      prizeType: 'CASH', prizeDescription: 'Rs. 2,000.00',        tierLabel: '4th Prize' },
                { matchedNumbers: 2, letterMatched: false, specialComponentMatched: false, prizeAmount: 200,        prizeType: 'CASH', prizeDescription: 'Rs. 200.00',          tierLabel: '5th Prize' },
                { matchedNumbers: 1, letterMatched: true,  specialComponentMatched: false, prizeAmount: 200,        prizeType: 'CASH', prizeDescription: 'Rs. 200.00',          tierLabel: '6th Prize' },
                { matchedNumbers: 1, letterMatched: false, specialComponentMatched: false, prizeAmount: 40,         prizeType: 'CASH', prizeDescription: 'Rs. 40.00',           tierLabel: '7th Prize' },
                { matchedNumbers: 0, letterMatched: true,  specialComponentMatched: false, prizeAmount: 40,         prizeType: 'CASH', prizeDescription: 'Rs. 40.00',           tierLabel: '8th Prize' },
            ],
            letterOnlyPrize: 40,
        };
    }

    public getTotalNumbers(): number {
        return 4;
    }

    public hasSpecialComponent(): boolean {
        return false;
    }
}
