import { ChartData, FinancialData, UserSignupData, LiveOrder, User, ServiceCategory, Job, ProviderProfile } from './types';

export const ADMIN_USER: User = { id: 'usr-admin', name: 'Admin User', email: 'admin@fixit.com', avatar: 'https://picsum.photos/seed/admin/100', type: 'Admin', joinDate: '2023-01-01', status: 'Active' };

export const POPULAR_SERVICES_DATA: ChartData[] = [
  { name: 'Electrical', value: 400 },
  { name: 'Plumbing', value: 300 },
  { name: 'HVAC', value: 300 },
  { name: 'Painting', value: 200 },
  { name: 'Carpentry', value: 278 },
  { name: 'Cleaning', value: 189 },
];

export const FINANCIALS_DATA: FinancialData[] = [
    { name: 'Jan', profit: 4000, loss: 2400 },
    { name: 'Feb', profit: 3000, loss: 1398 },
    { name: 'Mar', profit: 2000, loss: 9800 },
    { name: 'Apr', profit: 2780, loss: 3908 },
    { name: 'May', profit: 1890, loss: 4800 },
    { name: 'Jun', profit: 2390, loss: 3800 },
    { name: 'Jul', profit: 3490, loss: 4300 },
];

export const USER_SIGNUPS_DATA: UserSignupData[] = [
    { month: 'Jan', customers: 120, providers: 30 },
    { month: 'Feb', customers: 150, providers: 45 },
    { month: 'Mar', customers: 180, providers: 50 },
    { month: 'Apr', customers: 210, providers: 65 },
    { month: 'May', customers: 250, providers: 70 },
    { month: 'Jun', customers: 280, providers: 85 },
];

export const LIVE_ORDERS_DATA: LiveOrder[] = [
    { id: 'ORD-001', customerName: 'Alice Johnson', providerName: 'Bob Vance', status: 'En Route', location: { lat: 34.0522, lng: -118.2437 }, eta: 12 },
    { id: 'ORD-002', customerName: 'Charlie Brown', providerName: 'Diana Prince', status: 'In Progress', location: { lat: 34.0600, lng: -118.2500 }, eta: 0 },
    { id: 'ORD-003', customerName: 'Eve Adams', providerName: 'Frank Castle', status: 'Arrived', location: { lat: 34.0450, lng: -118.2300 }, eta: 0 },
    { id: 'ORD-004', customerName: 'Grace Lee', providerName: 'Heidi Turner', status: 'En Route', location: { lat: 34.0555, lng: -118.2650 }, eta: 8 },
];

export const USERS_DATA: User[] = [
    { id: 'usr-001', name: 'John Doe', email: 'john.doe@example.com', avatar: 'https://picsum.photos/seed/usr-001/100', type: 'Customer', joinDate: '2023-01-15', status: 'Active' },
    { id: 'usr-002', name: 'Jane Smith', email: 'provider@fixit.com', avatar: 'https://picsum.photos/seed/usr-002/100', type: 'Provider', joinDate: '2023-02-20', status: 'Active' },
    { id: 'usr-003', name: 'Mike Johnson', email: 'mike.johnson@example.com', avatar: 'https://picsum.photos/seed/usr-003/100', type: 'Provider', joinDate: '2023-03-10', status: 'Suspended' },
    { id: 'usr-004', name: 'Emily Davis', email: 'customer@fixit.com', avatar: 'https://picsum.photos/seed/usr-004/100', type: 'Customer', joinDate: '2023-04-05', status: 'Active' },
    { id: 'usr-005', name: 'Chris Lee', email: 'chris.lee@example.com', avatar: 'https://picsum.photos/seed/usr-005/100', type: 'Provider', joinDate: '2023-05-21', status: 'Active' },
    { id: 'usr-006', name: 'Patricia Brown', email: 'patricia.brown@example.com', avatar: 'https://picsum.photos/seed/usr-006/100', type: 'Customer', joinDate: '2023-06-11', status: 'Active' },
    { id: 'usr-007', name: 'Robert Wilson', email: 'robert.wilson@example.com', avatar: 'https://picsum.photos/seed/usr-007/100', type: 'Provider', joinDate: '2023-07-19', status: 'Active' },
    { id: 'usr-008', name: 'Linda Miller', email: 'linda.miller@example.com', avatar: 'https://picsum.photos/seed/usr-008/100', type: 'Customer', joinDate: '2023-08-30', status: 'Suspended' },
    { id: 'usr-009', name: 'David Garcia', email: 'david.garcia@example.com', avatar: 'https://picsum.photos/seed/usr-009/100', type: 'Customer', joinDate: '2023-09-14', status: 'Active' },
    { id: 'usr-010', name: 'Susan Martinez', email: 'susan.martinez@example.com', avatar: 'https://picsum.photos/seed/usr-010/100', type: 'Provider', joinDate: '2023-10-25', status: 'Active' },
];

// --- NEW DATA FOR CUSTOMER & PROVIDER APPS ---

export const SERVICE_CATEGORIES: ServiceCategory[] = [
    { id: 'cat-01', name: 'Plumbing', icon: 'plumbing' },
    { id: 'cat-02', name: 'Electrical', icon: 'electrical' },
    { id: 'cat-03', name: 'HVAC', icon: 'hvac' },
    { id: 'cat-04', name: 'Painting', icon: 'painting' },
    { id: 'cat-05', name: 'Cleaning', icon: 'cleaning' },
    { id: 'cat-06', name: 'Carpentry', icon: 'carpentry' },
    { id: 'cat-07', name: 'Appliances', icon: 'appliances' },
    { id: 'cat-08', name: 'Other', icon: 'other' },
];

export const PROVIDERS_DATA: ProviderProfile[] = [
    { id: 'prov-01', name: 'Bob Vance', avatar: 'https://picsum.photos/seed/prov-01/100', companyName: 'Vance Refrigeration', rating: 4.8, completedJobs: 124, distance: 2.5, eta: 12, skills: ['HVAC', 'Refrigeration'], bio: 'Specializing in commercial and residential cooling systems.' },
    { id: 'prov-02', name: 'Diana Prince', avatar: 'https://picsum.photos/seed/prov-02/100', companyName: 'Wonder Services', rating: 4.9, completedJobs: 312, distance: 3.1, eta: 15, skills: ['Plumbing', 'Electrical', 'Carpentry'], bio: 'Your all-in-one solution for home repairs and maintenance.' },
    { id: 'prov-03', name: 'Frank Castle', avatar: 'https://picsum.photos/seed/prov-03/100', companyName: 'Punisher Repairs', rating: 4.5, completedJobs: 88, distance: 5.2, eta: 20, skills: ['Appliance Repair', 'Security Systems'], bio: 'No job is too tough. Getting it done right, the first time.' },
];

export const CUSTOMER_JOBS_DATA: Job[] = [
    { 
        id: 'job-001', 
        service: 'Leaky Faucet Repair', 
        status: 'En Route',
        customer: { id: 'usr-004', name: 'Emily Davis', address: '123 Maple St, Springfield', avatar: 'https://picsum.photos/seed/usr-004/100' },
        provider: PROVIDERS_DATA[0],
        requestTime: 'Today, 10:30 AM',
        priceEstimate: 75
    },
    { 
        id: 'job-002', 
        service: 'Outlet Installation', 
        status: 'Completed',
        customer: { id: 'usr-004', name: 'Emily Davis', address: '123 Maple St, Springfield', avatar: 'https://picsum.photos/seed/usr-004/100' },
        provider: PROVIDERS_DATA[1],
        requestTime: 'Yesterday, 3:00 PM',
        completionTime: 'Yesterday, 4:15 PM',
        priceEstimate: 120,
        finalPrice: 125,
    },
    { 
        id: 'job-003', 
        service: 'AC Unit Inspection', 
        status: 'Requested',
        customer: { id: 'usr-004', name: 'Emily Davis', address: '123 Maple St, Springfield', avatar: 'https://picsum.photos/seed/usr-004/100' },
        requestTime: 'Tomorrow, 9:00 AM'
    },
];

export const PROVIDER_REQUESTS_DATA: Job[] = [
    {
        id: 'req-001',
        service: 'Clogged Drain',
        status: 'Requested',
        customer: { id: 'usr-001', name: 'John Doe', address: '456 Oak Ave, Springfield', avatar: 'https://picsum.photos/seed/usr-001/100' },
        requestTime: 'Now',
        priceEstimate: 90
    },
    {
        id: 'req-002',
        service: 'Light Fixture Replacement',
        status: 'Requested',
        customer: { id: 'usr-009', name: 'David Garcia', address: '789 Pine Ln, Springfield', avatar: 'https://picsum.photos/seed/usr-009/100' },
        requestTime: 'In 30 minutes',
        priceEstimate: 150
    }
];

export const PROVIDER_JOB_HISTORY: Job[] = [
    { 
        id: 'hist-001', 
        service: 'Full House Repainting', 
        status: 'Completed',
        customer: { id: 'usr-006', name: 'Patricia Brown', address: '111 Elm Ct, Springfield', avatar: 'https://picsum.photos/seed/usr-006/100' },
        requestTime: '3 days ago',
        completionTime: '2 days ago',
        finalPrice: 2500,
    },
    { 
        id: 'hist-002', 
        service: 'Garbage Disposal Repair', 
        status: 'Completed',
        customer: { id: 'usr-008', name: 'Linda Miller', address: '222 Birch Rd, Springfield', avatar: 'https://picsum.photos/seed/usr-008/100' },
        requestTime: 'Last week',
        completionTime: 'Last week',
        finalPrice: 150,
    },
];
