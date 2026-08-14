import React, { useState } from 'react';
import { Users, UserPlus, ShieldCheck, Key, Clock, MoreVertical, Mail, CheckCircle2, Shield, Info } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '../components/ui/Table';
import { Input, SearchInput } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { Tabs } from '../components/ui/Tabs';
import { MOCK_TEAM_MEMBERS, MOCK_ACTIVITY_LOGS } from '../data/mockTeam';
import { TeamMember, UserRole } from '../types/team';
import { useNotifications } from '../contexts/NotificationContext';

export const TeamPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('members');
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(MOCK_TEAM_MEMBERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const { addNotification } = useNotifications();

  // Invite Form state
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<UserRole>('Engineer');

  const filteredMembers = teamMembers.filter(
    (m) =>
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail) return;

    const newMember: TeamMember = {
      id: `usr-${Date.now().toString().slice(-4)}`,
      name: inviteEmail.split('@')[0],
      email: inviteEmail,
      avatarUrl: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80`,
      role: inviteRole,
      status: 'pending',
      lastActive: 'Invited just now',
      mfaEnabled: false,
    };

    setTeamMembers([...teamMembers, newMember]);
    setIsInviteModalOpen(false);
    setInviteEmail('');
    addNotification('success', 'Invitation Sent', `Sent invitation to ${newMember.email} as ${inviteRole}.`);
  };

  const roleDescriptions = [
    { role: 'Owner', desc: 'Full workspace administrative control, billing access, and domain management.' },
    { role: 'Admin', desc: 'Can add/remove team members, rotate API keys, and edit alerting escalation rules.' },
    { role: 'Engineer', desc: 'Can configure monitored service endpoints, test probes, and resolve alerts.' },
    { role: 'Viewer', desc: 'Read-only access to latency percentiles, dashboards, and live log stream.' },
  ];

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Team Members & Access Control
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Manage organization members, role descriptions, RBAC permissions, and audit logs.
          </p>
        </div>

        <Button
          variant="primary"
          onClick={() => setIsInviteModalOpen(true)}
          leftIcon={<UserPlus className="w-4 h-4" />}
        >
          Invite Team Member
        </Button>
      </div>

      {/* TABS */}
      <Tabs
        activeTab={activeTab}
        onChange={setActiveTab}
        tabs={[
          { id: 'members', label: 'Team Members', count: teamMembers.length, icon: <Users className="w-4 h-4" /> },
          { id: 'rbac', label: 'RBAC & Role Descriptions', icon: <Shield className="w-4 h-4" /> },
          { id: 'audit', label: 'Security Audit Log', icon: <Clock className="w-4 h-4" /> },
        ]}
      />

      {/* MEMBERS TAB */}
      {activeTab === 'members' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-xl bg-white dark:bg-dark-card border border-slate-200 dark:border-slate-800">
            <div className="w-full sm:w-80">
              <SearchInput
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search member by name or email..."
              />
            </div>
            <span className="text-xs font-medium text-slate-400 hidden sm:inline-block">
              5 of 10 Pro Workspace Seats Used
            </span>
          </div>

          <Card className="p-0 overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Member</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>2FA Security</TableHead>
                  <TableHead>Last Active</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredMembers.map((member) => (
                  <TableRow key={member.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <img
                          src={member.avatarUrl}
                          alt={member.name}
                          className="w-8 h-8 rounded-full object-cover ring-2 ring-slate-200 dark:ring-slate-700"
                        />
                        <div>
                          <div className="font-semibold text-slate-900 dark:text-white">{member.name}</div>
                          <div className="text-2xs text-slate-400">{member.email}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                        {member.role === 'Owner' && <ShieldCheck className="w-3.5 h-3.5 text-brand-500" />}
                        {member.role}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge variant={member.status === 'active' ? 'operational' : 'warning'}>
                        {member.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {member.mfaEnabled ? (
                        <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Enforced
                        </span>
                      ) : (
                        <span className="text-xs text-slate-400">Disabled</span>
                      )}
                    </TableCell>
                    <TableCell className="text-xs text-slate-400 font-mono">{member.lastActive}</TableCell>
                    <TableCell className="text-right">
                      {member.role !== 'Owner' && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setTeamMembers(teamMembers.filter((m) => m.id !== member.id));
                            addNotification('info', 'Access Revoked', `Removed ${member.name} from team.`);
                          }}
                          className="text-red-500 hover:text-red-700"
                        >
                          Revoke
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </div>
      )}

      {/* RBAC TAB */}
      {activeTab === 'rbac' && (
        <div className="space-y-6">
          <Card className="p-6 space-y-4">
            <h3 className="font-bold text-base text-slate-900 dark:text-white">Workspace Role Descriptions</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {roleDescriptions.map((rd, i) => (
                <div key={i} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 space-y-1">
                  <div className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-brand-500" /> {rd.role}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{rd.desc}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* AUDIT LOG TAB */}
      {activeTab === 'audit' && (
        <Card className="p-0 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Timestamp</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Target Resource</TableHead>
                <TableHead>IP Address</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_ACTIVITY_LOGS.map((act) => (
                <TableRow key={act.id}>
                  <TableCell className="text-xs font-mono text-slate-400">
                    {new Date(act.timestamp).toLocaleString()}
                  </TableCell>
                  <TableCell className="font-semibold text-slate-900 dark:text-white">{act.userName}</TableCell>
                  <TableCell>
                    <span className="px-2 py-0.5 rounded bg-brand-50 text-brand-700 dark:bg-brand-950 dark:text-brand-300 text-3xs font-semibold">
                      {act.action}
                    </span>
                  </TableCell>
                  <TableCell className="text-xs text-slate-600 dark:text-slate-300 font-mono">{act.target}</TableCell>
                  <TableCell className="text-xs text-slate-400 font-mono">{act.ipAddress}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}

      {/* INVITE MEMBER MODAL */}
      <Modal
        isOpen={isInviteModalOpen}
        onClose={() => setIsInviteModalOpen(false)}
        title="Invite Team Member"
        description="Grant access to Apex Pulse workspace telemetry."
      >
        <form onSubmit={handleSendInvite} className="space-y-4">
          <Input
            label="Email Address"
            type="email"
            placeholder="colleague@yourcompany.com"
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            required
          />

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">Assign Role</label>
            <select
              value={inviteRole}
              onChange={(e) => setInviteRole(e.target.value as UserRole)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-dark-card text-slate-900 dark:text-slate-100 p-2 text-sm"
            >
              <option value="Admin">Admin (Full system access except billing)</option>
              <option value="Engineer">Engineer (Can edit services and rules)</option>
              <option value="Viewer">Viewer (Read-only dashboards)</option>
            </select>
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <Button variant="ghost" type="button" onClick={() => setIsInviteModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" type="submit">
              Send Email Invitation
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
