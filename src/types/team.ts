export type UserRole = 'Owner' | 'Admin' | 'Engineer' | 'Viewer';

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  role: UserRole;
  status: 'active' | 'pending' | 'inactive';
  lastActive: string;
  mfaEnabled: boolean;
}

export interface ActivityLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  target: string;
  timestamp: string;
  ipAddress: string;
}
