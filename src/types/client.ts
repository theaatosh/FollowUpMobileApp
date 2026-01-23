/**
 * Client related TypeScript types
 */

export type ClientStatus = 'active' | 'lead' | 'inactive' | 'closed';

export interface Client {
    id: string;
    name: string;
    email?: string;
    phone?: string;
    status: ClientStatus;
    lastContacted?: string; // ISO date
    nextFollowUp?: string; // ISO date
    company?: string;
}

export interface ClientFilter {
    search?: string;
    status?: ClientStatus | 'all';
}
