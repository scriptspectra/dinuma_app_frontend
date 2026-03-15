import { TokenCache } from "@clerk/clerk-expo";

// A completely robust global memory cache that survives React Native Fast Refresh
// but perfectly fulfills the user's "sign out when the app is closed" requirement.
const globalAny: any = globalThis;
if (!globalAny.__clerk_memory_cache) {
  globalAny.__clerk_memory_cache = {};
}
const memoryCache = globalAny.__clerk_memory_cache;

export const tokenCache: TokenCache = {
  async getToken(key: string) {
    try {
      return memoryCache[key] || null;
    } catch (err) {
      return null;
    }
  },
  async saveToken(key: string, value: string) {
    try {
      memoryCache[key] = value;
    } catch (err) {
      return;
    }
  },
  async clearToken(key: string) {
    try {
      delete memoryCache[key];
    } catch (err) {
      return;
    }
  },
};
