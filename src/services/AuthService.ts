import { User } from "../models/User"; //not user model created yet, just a placeholder for now

export class AuthService {
  private clerkClient: any;
  private supabaseClient: any;

  constructor(clerkClient: any, supabaseClient: any) {
    this.clerkClient = clerkClient;
    this.supabaseClient = supabaseClient;
  }

  public async register(
    name: string,
    email: string,
    password: string,
  ): Promise<User> {
    const signUpAttempt = await this.clerkClient.signUp.create({
      firstName: name,
      emailAddress: email,
      password,
    });

    await signUpAttempt.prepareEmailAddressVerification({
      strategy: "email_code",
    });

    return new User(signUpAttempt.createdUserId ?? "", name, email);
  }

  public async verifyEmail(
    code: string,
    name: string,
    email: string,
    signUpAttempt: any,
    setActive: any,
  ): Promise<User> {
    const result = await signUpAttempt.attemptEmailAddressVerification({
      code,
    });

    if (result.status !== "complete") {
      throw new Error("Email verification failed. Try again.");
    }

    await setActive({ session: result.createdSessionId });

    const userId = result.createdUserId;
    const user = new User(userId, name, email);

    const { error } = await this.supabaseClient
      .from("users")
      .upsert(user.toMap(), { onConflict: "id" });

    if (error) {
      throw new Error(`Failed to save profile: ${error.message}`);
    }

    return user;
  }

  public async login(
    email: string,
    password: string,
    signIn: any,
    setActive: any,
  ): Promise<User> {
    const result = await signIn.create({
      identifier: email,
      password,
    });

    await setActive({ session: result.createdSessionId });

    const userId = result.createdSessionId ? await this.getClerkUserId() : null;

    if (!userId) {
      throw new Error("Login failed: could not get user ID.");
    }

    const { data: profile, error } = await this.supabaseClient
      .from("users")
      .select("*")
      .eq("id", userId)
      .single();

    if (error || !profile) {
      throw new Error("Login failed: user profile not found in database.");
    }

    return User.fromMap(profile);
  }

  public async logout(signOut: any): Promise<void> {
    await signOut();
  }

  public async getCurrentUser(
    clerkUserId: string | null,
  ): Promise<User | null> {
    if (!clerkUserId) return null;

    const { data: profile, error } = await this.supabaseClient
      .from("users")
      .select("*")
      .eq("id", clerkUserId)
      .single();

    if (error || !profile) return null;

    return User.fromMap(profile);
  }

  public async updateFcmToken(userId: string, token: string): Promise<void> {
    const { error } = await this.supabaseClient
      .from("users")
      .update({ fcmToken: token })
      .eq("id", userId);

    if (error) {
      throw new Error(`Failed to update FCM token: ${error.message}`);
    }
  }

  private async getClerkUserId(): Promise<string | null> {
    const session = await this.clerkClient.session.getToken();
    return this.clerkClient.user?.id ?? null;
  }
}
