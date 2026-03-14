import { MatchingRule } from '../../types/MatchingRule';
import { LotteryBase } from '../LotteryBase';

// Mega Power - 5 numbers + letter + 1 power number (special component)
// The "Power" number is drawn separately and acts as the special component.
// Matching the power number alone or combined with main numbers unlocks additional prize tiers.
export class MegaPower extends LotteryBase {
    constructor(id: string, drawNumber: string, drawDate: Date) {
        super(id, 'Mega Power', drawNumber, drawDate);
    }

    public getMatchingRule(): MatchingRule {
        return {
            totalNumbers: 5,
            hasLetter: true,
            hasSpecialComponent: true,   // The "Power" number
            positional: false,
            prizeTiers: [
                // With Power number matched
                { matchedNumbers: 5, letterMatched: true,  specialComponentMatched: true,  prizeAmount: 200_000_000, prizeType: 'CASH', prizeDescription: 'Rs. 200,000,000.00', tierLabel: 'Super Jackpot' },
                { matchedNumbers: 5, letterMatched: false, specialComponentMatched: true,  prizeAmount: 20_000_000,  prizeType: 'CASH', prizeDescription: 'Rs. 20,000,000.00',  tierLabel: '1st Prize'     },
                { matchedNumbers: 4, letterMatched: true,  specialComponentMatched: true,  prizeAmount: 2_000_000,   prizeType: 'CASH', prizeDescription: 'Rs. 2,000,000.00',   tierLabel: '2nd Prize'     },
                { matchedNumbers: 4, letterMatched: false, specialComponentMatched: true,  prizeAmount: 100_000,     prizeType: 'CASH', prizeDescription: 'Rs. 100,000.00',     tierLabel: '3rd Prize'     },
                { matchedNumbers: 3, letterMatched: true,  specialComponentMatched: true,  prizeAmount: 10_000,      prizeType: 'CASH', prizeDescription: 'Rs. 10,000.00',      tierLabel: '4th Prize'     },
                { matchedNumbers: 3, letterMatched: false, specialComponentMatched: true,  prizeAmount: 2_000,       prizeType: 'CASH', prizeDescription: 'Rs. 2,000.00',       tierLabel: '5th Prize'     },
                { matchedNumbers: 2, letterMatched: true,  specialComponentMatched: true,  prizeAmount: 2_000,       prizeType: 'CASH', prizeDescription: 'Rs. 2,000.00',       tierLabel: '6th Prize'     },
                { matchedNumbers: 2, letterMatched: false, specialComponentMatched: true,  prizeAmount: 1_000,       prizeType: 'CASH', prizeDescription: 'Rs. 1,000.00',       tierLabel: '7th Prize'     },
                { matchedNumbers: 1, letterMatched: true,  specialComponentMatched: true,  prizeAmount: 1_000,       prizeType: 'CASH', prizeDescription: 'Rs. 1,000.00',       tierLabel: '8th Prize'     },
                { matchedNumbers: 0, letterMatched: true,  specialComponentMatched: true,  prizeAmount: 500,         prizeType: 'CASH', prizeDescription: 'Rs. 500.00',         tierLabel: '9th Prize'     },
                { matchedNumbers: 0, letterMatched: false, specialComponentMatched: true,  prizeAmount: 200,         prizeType: 'CASH', prizeDescription: 'Rs. 200.00',         tierLabel: '10th Prize'    },

                // Without Power number matched (standard tiers)
                { matchedNumbers: 5, letterMatched: true,  specialComponentMatched: false, prizeAmount: 4_000_000,   prizeType: 'CASH', prizeDescription: 'Rs. 4,000,000.00',  tierLabel: '1st Prize*'    },
                { matchedNumbers: 5, letterMatched: false, specialComponentMatched: false, prizeAmount: 200_000,     prizeType: 'CASH', prizeDescription: 'Rs. 200,000.00',    tierLabel: '2nd Prize*'    },
                { matchedNumbers: 4, letterMatched: true,  specialComponentMatched: false, prizeAmount: 10_000,      prizeType: 'CASH', prizeDescription: 'Rs. 10,000.00',     tierLabel: '3rd Prize*'    },
                { matchedNumbers: 4, letterMatched: false, specialComponentMatched: false, prizeAmount: 2_000,       prizeType: 'CASH', prizeDescription: 'Rs. 2,000.00',      tierLabel: '4th Prize*'    },
                { matchedNumbers: 3, letterMatched: true,  specialComponentMatched: false, prizeAmount: 1_000,       prizeType: 'CASH', prizeDescription: 'Rs. 1,000.00',      tierLabel: '5th Prize*'    },
                { matchedNumbers: 3, letterMatched: false, specialComponentMatched: false, prizeAmount: 200,         prizeType: 'CASH', prizeDescription: 'Rs. 200.00',        tierLabel: '6th Prize*'    },
                { matchedNumbers: 2, letterMatched: true,  specialComponentMatched: false, prizeAmount: 200,         prizeType: 'CASH', prizeDescription: 'Rs. 200.00',        tierLabel: '7th Prize*'    },
                { matchedNumbers: 2, letterMatched: false, specialComponentMatched: false, prizeAmount: 100,         prizeType: 'CASH', prizeDescription: 'Rs. 100.00',        tierLabel: '8th Prize*'    },
                { matchedNumbers: 1, letterMatched: true,  specialComponentMatched: false, prizeAmount: 100,         prizeType: 'CASH', prizeDescription: 'Rs. 100.00',        tierLabel: '9th Prize*'    },
                { matchedNumbers: 0, letterMatched: true,  specialComponentMatched: false, prizeAmount: 40,          prizeType: 'CASH', prizeDescription: 'Rs. 40.00',         tierLabel: '10th Prize*'   },
            ],
            letterOnlyPrize: 40,
        };
    }

    public getTotalNumbers(): number {
        return 5;
    }

    public hasSpecialComponent(): boolean {
        return true;
    }
}
