import { MatchingRule } from "../../types/MatchingRule";
import { LotteryBase } from "../LotteryBase";


export class MegaPower extends LotteryBase {
  constructor(id: string, drawNumber: string, drawDate: Date) {
    super(id, "Mega Power", drawNumber, drawDate);
  }

  public getMatchingRule(): MatchingRule {
    return {
      totalNumbers: 4,
      hasLetter: true,
      hasSpecialComponent: true, 
      positional: false,
            prizeTiers: [
                
                { matchedNumbers: 4, letterMatched: true,  specialComponentMatched: true,  prizeAmount: 202_650_924, prizeType: 'CASH', prizeDescription: 'Rs. 202,650,924.00', tierLabel: 'Mega Super Prize' },
                
                
                { matchedNumbers: 4, letterMatched: true,  specialComponentMatched: false, prizeAmount: 10_000_000,  prizeType: 'CASH', prizeDescription: 'Rs. 10,000,000.00',  tierLabel: 'Power Super Prize' },
                
                
                { matchedNumbers: 4, letterMatched: false, specialComponentMatched: true,  prizeAmount: 0,          prizeType: 'MOTOR_CAR', prizeDescription: 'Motor Car',         tierLabel: 'Grand Super Prize' },

                
                { matchedNumbers: 4, letterMatched: false, specialComponentMatched: false, prizeAmount: 2_000_000,   prizeType: 'CASH', prizeDescription: 'Rs. 2,000,000.00',   tierLabel: '1st Prize' },

                
                { matchedNumbers: 3, letterMatched: true,  specialComponentMatched: false, prizeAmount: 200_000,     prizeType: 'CASH', prizeDescription: 'Rs. 200,000.00',     tierLabel: '2nd Prize' },
                
                
                { matchedNumbers: 3, letterMatched: false, specialComponentMatched: false, prizeAmount: 5_000,       prizeType: 'CASH', prizeDescription: 'Rs. 5,000.00',       tierLabel: '3rd Prize' },

                
                { matchedNumbers: 2, letterMatched: true,  specialComponentMatched: false, prizeAmount: 2_000,       prizeType: 'CASH', prizeDescription: 'Rs. 2_000.00',       tierLabel: '4th Prize' },

                
                { matchedNumbers: 2, letterMatched: false, specialComponentMatched: false, prizeAmount: 200,         prizeType: 'CASH', prizeDescription: 'Rs. 200.00',         tierLabel: '5th Prize' },

                
                { matchedNumbers: 1, letterMatched: true,  specialComponentMatched: false, prizeAmount: 200,         prizeType: 'CASH', prizeDescription: 'Rs. 200.00',         tierLabel: '6th Prize' },

               
                { matchedNumbers: 1, letterMatched: false, specialComponentMatched: false, prizeAmount: 40,          prizeType: 'CASH', prizeDescription: 'Rs. 40.00',          tierLabel: '7th Prize' },

                
                { matchedNumbers: 0, letterMatched: true,  specialComponentMatched: false, prizeAmount: 40,          prizeType: 'CASH', prizeDescription: 'Rs. 40.00',          tierLabel: '8th Prize' },

                
                { matchedNumbers: 0, letterMatched: false, specialComponentMatched: true,  prizeAmount: 40,          prizeType: 'CASH', prizeDescription: 'Rs. 40.00',          tierLabel: '9th Prize' },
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