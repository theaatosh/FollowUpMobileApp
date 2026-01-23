/**
 * FollowUp related TypeScript types
 */

export interface Client {
    id: string;
    name: string;
    email?: string;
    phone?: string;
}

export interface FollowUp {
    id: string;
    clientId: string;
    client: Client;
    scheduledAt: string; // ISO date string
    note?: string;
    status: 'pending' | 'completed' | 'cancelled';
    createdAt: string;
    updatedAt: string;
}

export interface FollowUpSection {
    title: string;
    type: 'overdue' | 'today' | 'upcoming';
    count: number;
    data: FollowUp[];
}
