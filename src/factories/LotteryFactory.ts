import { LotteryType } from '../enums/LotteryType';
import { LotteryBase } from '../models/LotteryBase';
import { Govisetha } from '../models/lotteries/Govisetha';

export class LotteryFactory {
    public static createLottery(type: LotteryType, drawNumber: string, drawDate: Date): LotteryBase {
        switch (type) {
            case LotteryType.GOVISETHA:
                return new Govisetha(type, drawNumber, drawDate);
            // Add other lotteries here as they are implemented
            default:
                throw new Error(`Lottery type ${type} is not yet supported for generic instantiation.`);
        }
    }
}