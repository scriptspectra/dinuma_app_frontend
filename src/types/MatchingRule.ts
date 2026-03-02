
export interface PrizeTier {
    matchedNumbers: number;
    letterMatched: boolean;
    specialComponentMatched: boolean;
    prizeAmount: number;
    prizeType: 'CASH' | 'MOTOR_CAR' | 'OTHER';
    prizeDescription: string;
    tierLabel: string;
}

export interface MatchingRule {
    totalNumbers: number;
    hasLetter: boolean;
    hasSpecialComponent: boolean;
    positional: boolean;
    prizeTiers: PrizeTier[];
    letterOnlyPrize: number;
    secondaryPrizeStructure?: MatchingRule;
}
