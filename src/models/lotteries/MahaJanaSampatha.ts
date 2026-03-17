import { MatchingRule } from '../../types/MatchingRule';
import { LotteryBase } from '../LotteryBase';


export class MahajanaSampatha extends LotteryBase {
    private superPrizeAmount: number;

    constructor(
        id: string,
        drawNumber: string,
        drawDate: Date,
        superPrizeAmount: number = 0   
    ) {
        super(id, 'Mahajana Sampatha', drawNumber, drawDate);
        this.superPrizeAmount = superPrizeAmount;
    }

    public getSuperPrizeAmount(): number {
        return this.superPrizeAmount;
    }

    public getMatchingRule(): MatchingRule {
        return {
            totalNumbers: 6,
            hasLetter: true,
            hasSpecialComponent: false,
            positional: false,
            prizeTiers: [
                
                { matchedNumbers: 6, letterMatched: true,  specialComponentMatched: false, prizeAmount: this.superPrizeAmount, prizeType: 'CASH', prizeDescription: `Rs. ${this.superPrizeAmount.toLocaleString()}.00`, tierLabel: 'Super Prize'  },
                
                { matchedNumbers: 6, letterMatched: false, specialComponentMatched: false, prizeAmount: 2_000_000,             prizeType: 'CASH', prizeDescription: 'Rs. 2,000,000.00',                                  tierLabel: '1st Prize'    },
                
                { matchedNumbers: 5, letterMatched: true,  specialComponentMatched: false, prizeAmount: 200_000,               prizeType: 'CASH', prizeDescription: 'Rs. 200,000.00',                                    tierLabel: '2nd Prize'    },
                
                { matchedNumbers: 5, letterMatched: false, specialComponentMatched: false, prizeAmount: 10_000,                prizeType: 'CASH', prizeDescription: 'Rs. 10,000.00',                                     tierLabel: '3rd Prize'    },
                
                { matchedNumbers: 4, letterMatched: true,  specialComponentMatched: false, prizeAmount: 2_000,                 prizeType: 'CASH', prizeDescription: 'Rs. 2,000.00',                                      tierLabel: '4th Prize'    },
                
                { matchedNumbers: 4, letterMatched: false, specialComponentMatched: false, prizeAmount: 200,                   prizeType: 'CASH', prizeDescription: 'Rs. 200.00',                                        tierLabel: '5th Prize'    },
                
                { matchedNumbers: 3, letterMatched: true,  specialComponentMatched: false, prizeAmount: 200,                   prizeType: 'CASH', prizeDescription: 'Rs. 200.00',                                        tierLabel: '6th Prize'    },
                
                { matchedNumbers: 3, letterMatched: false, specialComponentMatched: false, prizeAmount: 60,                    prizeType: 'CASH', prizeDescription: 'Rs. 60.00',                                         tierLabel: '7th Prize'    },
                
                { matchedNumbers: 2, letterMatched: true,  specialComponentMatched: false, prizeAmount: 60,                    prizeType: 'CASH', prizeDescription: 'Rs. 60.00',                                         tierLabel: '8th Prize'    },
                
                { matchedNumbers: 0, letterMatched: true,  specialComponentMatched: false, prizeAmount: 40,                    prizeType: 'CASH', prizeDescription: 'Rs. 40.00',                                         tierLabel: '9th Prize'    },
            ],
            letterOnlyPrize: 40,
        };
    }

    public getTotalNumbers(): number {
        return 6;
    }

    public hasSpecialComponent(): boolean {
        return false;
    }
}