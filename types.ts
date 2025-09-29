export interface ChartData {
  name: string;
  value: number;
}

export interface FinancialData {
    name: string;
    profit: number;
    loss: number;
}

export interface UserSignupData {
    month: string;
    customers: number;
    providers: number;
}

export interface LiveOrder {
    id: string;
    customerName: string;
    providerName: string;
    status: 'En Route' | 'In Progress' | 'Arrived';
    location: {
        lat: number;
        lng: number;
    };
    eta: number; // in minutes
}

export interface User {
    id: string;
    name: string;
    email: string;
    avatar: string;
    type: 'Customer' | 'Provider' | 'Admin';
    joinDate: string;
    status: 'Active' | 'Suspended';
}

// NEW TYPES FOR CUSTOMER & PROVIDER APPS

export interface ServiceCategory {
    id: string;
    name: string;
    icon: string;
}

export interface ProviderProfile {
    id: string;
    name: string;
    avatar: string;
    companyName: string;
    rating: number;
    completedJobs: number;
    distance: number; // in km
    eta: number; // in minutes
    skills?: string[];
    bio?: string;
}

export type JobStatus = 'Requested' | 'Assigned' | 'En Route' | 'Arrived' | 'In Progress' | 'Completed' | 'Cancelled';

export interface Job {
    id: string;
    service: string;
    status: JobStatus;
    customer: {
        id: string;
        name: string;
        address: string;
        avatar: string;
    };
    provider?: ProviderProfile;
    requestTime: string;
    completionTime?: string;
    priceEstimate?: number;
    finalPrice?: number;
}
