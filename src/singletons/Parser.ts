import { LotteryType } from "../enums/LotteryType";
import { TicketStatus } from "../enums/TicketStatus";
import { Ticket } from "../models/Ticket";

export class Parser {
  private static instance: Parser | null = null;

  private static readonly CODE_MAP: Record<string, LotteryType> = {
    "0800": LotteryType.MAHAJANA_SAMPATHA,
    "0810": LotteryType.GOVISETHA,
    "0840": LotteryType.DHANA_NIDHANAYA,
    "0830": LotteryType.MEGA_POWER,
    "0870": LotteryType.NLB_JAYA,
  };

  private constructor() {}

  public static getInstance(): Parser {
    if (!Parser.instance) {
      Parser.instance = new Parser();
    }
    return Parser.instance;
  }

  public parse(rawData: string, userId: string): Ticket {
    const type = this.detectType(rawData);
    const numbers = this.extractNumbers(rawData, type);
    const letter = this.extractLetter(rawData, type);
    const specialComponent = this.extractSpecialComponent(rawData, type);
    const drawNumber = this.extractDrawNumber(rawData);

    const barcodeMatch = rawData.match(/(?:\s|^)\d{15}(?:\s|$)/);
    const barcode = barcodeMatch
      ? barcodeMatch[0].trim()
      : Date.now().toString();

    return new Ticket(
      barcode,
      userId,
      type,
      drawNumber,
      numbers,
      letter,
      specialComponent,
      rawData,
      new Date(),
      TicketStatus.PENDING,
      0,
    );
  }

  private detectType(rawData: string): LotteryType {
    const barcodeMatch = rawData.match(/(?:\s|^)\d{15}(?:\s|$)/);
    if (!barcodeMatch) {
      throw new Error(
        `Invalid QR data: no 15-digit barcode found in: ${rawData}`,
      );
    }

    const barcode = barcodeMatch[0].trim();
    const lotteryCode = barcode.substring(0, 4);
    const type = Parser.CODE_MAP[lotteryCode];

    if (!type) {
      throw new Error(`Unknown lottery code: ${lotteryCode}`);
    }

    return type;
  }

  private extractNumbers(rawData: string, type: LotteryType): string[] {
    let pattern: RegExp;

    switch (type) {
      case LotteryType.MAHAJANA_SAMPATHA:
        pattern = /\d{15}\s+[A-Za-z]\s+(\d)(\d)(\d)(\d)(\d)(\d)/;
        break;

      case LotteryType.NLB_JAYA:
        pattern = /\s+[A-Za-z]\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)/;
        break;

      case LotteryType.MEGA_POWER:
        pattern = /\s+[A-Za-z]\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)/;
        break;

      case LotteryType.GOVISETHA:
        pattern = /\s+[A-Za-z]\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)/;
        break;

      case LotteryType.DHANA_NIDHANAYA:
        pattern = /\s+[A-Za-z]\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+[A-Za-z]/;
        break;

      default:
        pattern = /\s+[A-Za-z]\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)/;
        break;
    }

    const match = rawData.match(pattern);
    if (!match) {
      throw new Error("Failed to extract numbers from QR data.");
    }

    return match.slice(1);
  }

  private extractLetter(rawData: string, type: LotteryType): string | null {
    let pattern: RegExp;

    switch (type) {
      case LotteryType.MAHAJANA_SAMPATHA:
        pattern = /\d{15}\s+([A-Za-z])\s+\d{6}/;
        break;

      case LotteryType.NLB_JAYA:
        pattern = /\s+([A-Za-z])\s+\d+\s+\d+\s+\d+\s+\d+/;
        break;

      case LotteryType.MEGA_POWER:
        pattern = /([A-Za-z])\s+\d+\s+\d+\s+\d+\s+\d+\s+\d+/;
        break;

      case LotteryType.GOVISETHA:
      case LotteryType.DHANA_NIDHANAYA:
        pattern = /\s+([A-Za-z])\s+\d+\s+\d+\s+\d+\s+\d+/;
        break;
      default:
        pattern = /\s+([A-Za-z])\s+\d+\t/;
        break;
    }

    const match = rawData.match(pattern);
    return match ? match[1] : null;
  }

  private extractSpecialComponent(
    rawData: string,
    type: LotteryType,
  ): string | null {
    switch (type) {
      case LotteryType.MEGA_POWER: {
        const pattern = /[A-Za-z]\s+(\d+)\s+\d+\s+\d+\s+\d+\s+\d+/;
        const match = rawData.match(pattern);
        return match ? match[1] : null;
      }

      case LotteryType.DHANA_NIDHANAYA: {
        const pattern = /\d+\s+\d+\s+\d+\s+\d+\s+([A-Za-z])/;
        const match = rawData.match(pattern);
        return match ? match[1] : null;
      }

      default:
        return null;
    }
  }

  private extractDrawNumber(rawData: string): string {
    const barcodeMatch = rawData.match(/(?:\s|^)\d{15}(?:\s|$)/);
    console.log(barcodeMatch);
    if (!barcodeMatch) {
      throw new Error("Invalid QR data: no 15-digit barcode found.");
    }

    return barcodeMatch[0].trim().substring(4, 8);
  }
}