import { Validator } from '../src/singletons/Validator';
import { Ticket } from '../src/models/Ticket';
import { LotteryType } from '../src/enums/LotteryType';
import { TicketStatus } from '../src/enums/TicketStatus';
import { LotteryManager } from '../src/singletons/LotteryManager';

// Mock the LotteryManager so we don't hit the actual Supabase database
jest.mock('../src/singletons/LotteryManager');
// Mock Supabase client to prevent 'supabaseUrl is required' init crash in Node ENV
jest.mock('../src/lib/supabase', () => ({
    supabase: {}
}));

describe('Validator Scenarios', () => {
    let validator: Validator;
    let mockLotteryManager: jest.Mocked<LotteryManager>;

    beforeEach(() => {
        // Clear all mocks and reset internal state
        jest.clearAllMocks();
        
        // Setup LotteryManager mocked instance
        mockLotteryManager = {
            getDrawData: jest.fn(),
            handleNewScan: jest.fn(),
        } as unknown as jest.Mocked<LotteryManager>;

        // Force a fresh Validator instance bypassing the singleton for testing encapsulation.
        // And manually inject the mock manager
        (Validator as any).instance = null;
        validator = Validator.getInstance();
        (validator as any).lotteryManager = mockLotteryManager;

        // Mock current Date to 2026-03-30T12:00:00Z to have predictable "now" evaluations
        jest.useFakeTimers().setSystemTime(new Date('2026-03-30T12:00:00Z'));
    });

    afterEach(() => {
        jest.useRealTimers();
    });

    it('Scenario 1: Throws error for invalid QR', async () => {
        const ticket = new Ticket(
            'id1', 'uid1', LotteryType.GOVISETHA, 1200, ['1', '2', '3', '4'], 'A', null,
            'some_random_text_without_barcode' // Invalid
        );

        await expect(validator.validate(ticket)).rejects.toThrow('Invalid lottery ticket: Does not contain a valid 15-digit barcode.');
    });

    it('Scenario 4: Draw is Due (data is null)', async () => {
        const ticket = new Ticket(
            'id1', 'uid1', LotteryType.GOVISETHA, 1200, ['1', '2', '3', '4'], 'A', null,
            '081012001234567'
        );

        // Supabase returns nothing
        mockLotteryManager.getDrawData.mockResolvedValue(null);

        await validator.validate(ticket);

        expect(mockLotteryManager.handleNewScan).toHaveBeenCalledWith(ticket);
        expect(ticket.getStatus()).toBe(TicketStatus.PENDING); // Status stays pending
    });

    it('Scenario 4: Draw is Due (not 10 PM yet LK Time)', async () => {
        const ticket = new Ticket(
            'id1', 'uid1', LotteryType.GOVISETHA, 1200, ['1', '2', '3', '4'], 'A', null,
            '081012001234567'
        );

        // Set system time to 1:00 PM LK time (early in the day) -> 2026-03-30T07:30:00.000Z
        jest.setSystemTime(new Date('2026-03-30T07:30:00.000Z'));

        // DB actually has it preemptively but draw hasn't officially happened 
        mockLotteryManager.getDrawData.mockResolvedValue({
            date: '2026-03-30', // Draw date is today
            numbers: [1, 2, 3, 4],
            letter: 'A'
        });

        await validator.validate(ticket);

        // Should delegate to handle later because we haven't crossed 10 PM
        expect(mockLotteryManager.handleNewScan).toHaveBeenCalledWith(ticket);
    });

    it('Scenario 2: Ticket is Expired', async () => {
        const ticket = new Ticket(
            'id1', 'uid1', LotteryType.GOVISETHA, 1000, ['1', '2', '3', '4'], 'A', null,
            '081010001234567'
        );

        mockLotteryManager.getDrawData.mockResolvedValue({
            date: '2025-08-01', // > 6 months old
            numbers: [1, 2, 3, 4],
            letter: 'A'
        });

        await expect(validator.validate(ticket)).rejects.toThrow('This lottery ticket has expired (the draw date is older than 6 months).');
    });

    it('Scenario 3: In-Place result - Winner!', async () => {
        const ticket = new Ticket(
            'id1', 'uid1', LotteryType.GOVISETHA, 1100, ['11', '22', '33', '44'], 'C', null,
            '081011001234567'
        );

        // Within 6 months window
        mockLotteryManager.getDrawData.mockResolvedValue({
            date: '2026-01-15', 
            numbers: [11, 22, 33, 44],
            letter: 'C'
        });

        await validator.validate(ticket);

        expect(ticket.getStatus()).toBe(TicketStatus.WIN);
        expect(ticket.getWinAmount()).toBe(75031364); // Grand prize!
        expect(mockLotteryManager.handleNewScan).toHaveBeenCalledWith(ticket);
    });

    it('Scenario 3: In-Place result - Loser!', async () => {
        const ticket = new Ticket(
            'id1', 'uid1', LotteryType.GOVISETHA, 1100, ['12', '24', '35', '45'], 'D', null,
            '081011001234567'
        );

        // Within 6 months window
        mockLotteryManager.getDrawData.mockResolvedValue({
            date: '2026-01-15', 
            numbers: [11, 22, 33, 44],
            letter: 'C'
        });

        await validator.validate(ticket);

        expect(ticket.getStatus()).toBe(TicketStatus.NO_WIN);
        expect(ticket.getWinAmount()).toBe(0);
        expect(mockLotteryManager.handleNewScan).toHaveBeenCalledWith(ticket);
    });
});
