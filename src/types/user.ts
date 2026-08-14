export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  companyName: string;
  plan: 'Starter' | 'Professional' | 'Enterprise';
  timezone: string;
  theme: 'light' | 'dark' | 'system';
  apiKeysCount: number;
}
