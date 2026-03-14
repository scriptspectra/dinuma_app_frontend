import { User } from "../models/User";

export class AuthService {
  static mapClerkUserToModel(clerkUser: {
    id: string;
    fullName: string | null;
    primaryEmailAddress: { emailAddress: string } | null;
  }): User {
    return new User(
      clerkUser.id,
      clerkUser.fullName ?? "Unknown",
      clerkUser.primaryEmailAddress?.emailAddress ?? "",
    );
  }
}
