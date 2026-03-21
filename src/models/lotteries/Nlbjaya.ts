import { MatchingRule } from "../../types/MatchingRule";
import { LotteryBase } from "../LotteryBase";

export class NLBJaya extends LotteryBase {
  constructor(id: string, drawNumber: string, drawDate: Date) {
    super(id, "NLB_Jaya", drawNumber, drawDate);
  }

  public hasBonusDraw(): boolean {
    return true;
  }

  public getMatchingRule(): MatchingRule {
    return {
      totalNumbers: 4,
      hasLetter: true,
      hasSpecialComponent: false,
      positional: false,
      prizeTiers: [
        {
          matchedNumbers: 4,
          letterMatched: true,
          specialComponentMatched: false,
          prizeAmount: 4_000_000,
          prizeType: "CASH",
          prizeDescription: "Rs. 4,000,000.00",
          tierLabel: "Super Prize",
        },

        {
          matchedNumbers: 4,
          letterMatched: false,
          specialComponentMatched: false,
          prizeAmount: 600_000,
          prizeType: "CASH",
          prizeDescription: "Rs. 600,000.00",
          tierLabel: "1st Prize",
        },

        {
          matchedNumbers: 3,
          letterMatched: true,
          specialComponentMatched: false,
          prizeAmount: 40_000,
          prizeType: "CASH",
          prizeDescription: "Rs. 40,000.00",
          tierLabel: "2nd Prize",
        },

        {
          matchedNumbers: 3,
          letterMatched: false,
          specialComponentMatched: false,
          prizeAmount: 2_000,
          prizeType: "CASH",
          prizeDescription: "Rs. 2,000.00",
          tierLabel: "3rd Prize",
        },

        {
          matchedNumbers: 2,
          letterMatched: true,
          specialComponentMatched: false,
          prizeAmount: 500,
          prizeType: "CASH",
          prizeDescription: "Rs. 500.00",
          tierLabel: "4th Prize",
        },

        {
          matchedNumbers: 2,
          letterMatched: false,
          specialComponentMatched: false,
          prizeAmount: 100,
          prizeType: "CASH",
          prizeDescription: "Rs. 100.00",
          tierLabel: "5th Prize",
        },

        {
          matchedNumbers: 1,
          letterMatched: true,
          specialComponentMatched: false,
          prizeAmount: 100,
          prizeType: "CASH",
          prizeDescription: "Rs. 100.00",
          tierLabel: "6th Prize",
        },

        {
          matchedNumbers: 1,
          letterMatched: false,
          specialComponentMatched: false,
          prizeAmount: 40,
          prizeType: "CASH",
          prizeDescription: "Rs. 40.00",
          tierLabel: "7th Prize",
        },

        {
          matchedNumbers: 0,
          letterMatched: true,
          specialComponentMatched: false,
          prizeAmount: 40,
          prizeType: "CASH",
          prizeDescription: "Rs. 40.00",
          tierLabel: "8th Prize",
        },
      ],
      letterOnlyPrize: 40,

      secondaryPrizeStructure: {
        totalNumbers: 4,
        hasLetter: false,
        hasSpecialComponent: false,
        positional: true,
        prizeTiers: [
          {
            matchedNumbers: 4,
            letterMatched: false,
            specialComponentMatched: false,
            prizeAmount: 1_000_000,
            prizeType: "CASH",
            prizeDescription: "Rs. 1,000,000.00",
            tierLabel: "Bonus 1st Prize",
          },
          {
            matchedNumbers: 3,
            letterMatched: false,
            specialComponentMatched: false,
            prizeAmount: 2_000,
            prizeType: "CASH",
            prizeDescription: "Rs. 2,000.00",
            tierLabel: "Bonus 2nd Prize",
          },
          {
            matchedNumbers: 2,
            letterMatched: false,
            specialComponentMatched: false,
            prizeAmount: 200,
            prizeType: "CASH",
            prizeDescription: "Rs. 200.00",
            tierLabel: "Bonus 3rd Prize",
          },
          {
            matchedNumbers: 1,
            letterMatched: false,
            specialComponentMatched: false,
            prizeAmount: 40,
            prizeType: "CASH",
            prizeDescription: "Rs. 40.00",
            tierLabel: "Bonus 4th Prize",
          },
        ],
        letterOnlyPrize: 0,
      },
    };
  }

  public getTotalNumbers(): number {
    return 4;
  }

  public hasSpecialComponent(): boolean {
    return false;
  }
}