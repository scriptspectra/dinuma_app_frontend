<<<<<<< HEAD
import { Ticket } from "./Ticket";

export class User {
  private id: string;
  private name: string;
  private email: string;
  private fcmToken: string | null;
  private ticketList: Ticket[];

  constructor(
    id: string,
    name: string,
    email: string,
    fcmToken: string | null = null,
    ticketList: Ticket[] = [],
  ) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.fcmToken = fcmToken;
    this.ticketList = ticketList;
  }

  public getId(): string {
    return this.id;
  }

  public getName(): string {
    return this.name;
  }

  public getEmail(): string {
    return this.email;
  }

  public getTickets(): Ticket[] {
    return [...this.ticketList];
  }

  public addTicket(ticket: Ticket): void {
    this.ticketList.push(ticket);
  }

  public updateFcmToken(token: string): void {
    this.fcmToken = token;
  }

  public toMap(): object {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      fcmToken: this.fcmToken,
      ticketList: this.ticketList.map((t) => t.toMap()),
    };
  }

  public static fromMap(data: any): User {
    const tickets = (data.ticketList ?? []).map((t: any) => Ticket.fromMap(t));
    return new User(
      data.id,
      data.name,
      data.email,
      data.fcmToken ?? null,
      tickets,
    );
  }
=======
import { Ticket } from './Ticket';

export class User {
    private id: string;
    private name: string;
    private email: string;
    private fcmToken: string | null;
    private ticketList: Ticket[];

    constructor(
        id: string,
        name: string,
        email: string,
        fcmToken: string | null = null,
        ticketList: Ticket[] = []
    ) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.fcmToken = fcmToken;
        this.ticketList = ticketList;
    }


    public getId(): string {
        return this.id;
    }

    public getName(): string {
        return this.name;
    }

    public getEmail(): string {
        return this.email;
    }

    public getTickets(): Ticket[] {
        return [...this.ticketList];
    }

    public addTicket(ticket: Ticket): void {
        this.ticketList.push(ticket);
    }


    public updateFcmToken(token: string): void {
        this.fcmToken = token;
    }

    public toMap(): object {
        return {
            id: this.id,
            name: this.name,
            email: this.email,
            fcmToken: this.fcmToken,
            ticketList: this.ticketList.map((t) => t.toMap()),
        };
    }

    public static fromMap(data: any): User {
        const tickets = (data.ticketList ?? []).map((t: any) => Ticket.fromMap(t));
        return new User(
            data.id,
            data.name,
            data.email,
            data.fcmToken ?? null,
            tickets
        );
    }
>>>>>>> e66476ea91db4fe76cdc141c036f44cf9c44f13a
}
