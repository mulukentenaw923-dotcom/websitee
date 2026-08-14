export interface ServiceItem {
  id: string;
  icon: string;
  key: 'savings' | 'current' | 'digital' | 'loans' | 'cards' | 'interestFree' | 'forex' | 'diaspora';
}

export const services: ServiceItem[] = [
  { id: 's1', icon: 'PiggyBank', key: 'savings' },
  { id: 's2', icon: 'Wallet', key: 'current' },
  { id: 's3', icon: 'Smartphone', key: 'digital' },
  { id: 's4', icon: 'Landmark', key: 'loans' },
  { id: 's5', icon: 'CreditCard', key: 'cards' },
  { id: 's6', icon: 'Sparkles', key: 'interestFree' },
  { id: 's7', icon: 'ArrowLeftRight', key: 'forex' },
  { id: 's8', icon: 'Globe', key: 'diaspora' },
];

export interface StatItem {
  value: string;
  suffix: string;
  key: 'customers' | 'branches' | 'atms' | 'employees' | 'capital' | 'years';
}

export const stats: StatItem[] = [
  { value: '2.4', suffix: 'M+', key: 'customers' },
  { value: '700', suffix: '+', key: 'branches' },
  { value: '1200', suffix: '+', key: 'atms' },
  { value: '8500', suffix: '+', key: 'employees' },
  { value: '5.2', suffix: 'B', key: 'capital' },
  { value: '6', suffix: '+', key: 'years' },
];

export interface ExchangeRate {
  currency: string;
  code: string;
  flag: string;
  buy: number;
  sell: number;
}

export const exchangeRates: ExchangeRate[] = [
  { currency: 'US Dollar', code: 'USD', flag: '🇺🇸', buy: 128.45, sell: 131.2 },
  { currency: 'Euro', code: 'EUR', flag: '🇪🇺', buy: 138.72, sell: 141.55 },
  { currency: 'British Pound', code: 'GBP', flag: '🇬🇧', buy: 161.3, sell: 164.8 },
  { currency: 'UAE Dirham', code: 'AED', flag: '🇦🇪', buy: 34.98, sell: 35.72 },
  { currency: 'Saudi Riyal', code: 'SAR', flag: '🇸🇦', buy: 34.25, sell: 34.98 },
  { currency: 'Japanese Yen', code: 'JPY', flag: '🇯🇵', buy: 0.86, sell: 0.89 },
  { currency: 'Chinese Yuan', code: 'CNY', flag: '🇨🇳', buy: 17.85, sell: 18.22 },
  { currency: 'Kenyan Shilling', code: 'KES', flag: '🇰🇪', buy: 0.98, sell: 1.02 },
];

export interface NewsItem {
  id: string;
  category: 'announcements' | 'press' | 'events';
  date: string;
  title: string;
  excerpt: string;
  image: string;
}

export const newsItems: NewsItem[] = [
  {
    id: 'n1',
    category: 'press',
    date: '2026-07-28',
    title: 'Amhara Bank Records 32% Profit Growth in FY2025/26',
    excerpt: 'The bank announced record-breaking financial results, with net profit reaching 2.8 billion Birr for the fiscal year.',
    image: 'finance',
  },
  {
    id: 'n2',
    category: 'announcements',
    date: '2026-07-15',
    title: 'New Mobile Banking App 2.0 Now Available',
    excerpt: 'Enhanced features including biometric login, instant transfers, and multi-currency wallet are now live for all customers.',
    image: 'mobile',
  },
  {
    id: 'n3',
    category: 'events',
    date: '2026-08-05',
    title: 'Amhara Bank Sponsors Ethiopia Innovation Summit 2026',
    excerpt: 'The bank is proud to be the title sponsor of this year\'s national technology and innovation summit in Addis Ababa.',
    image: 'event',
  },
  {
    id: 'n4',
    category: 'announcements',
    date: '2026-06-20',
    title: '15 New Branches Opening Across Regional Cities',
    excerpt: 'Expanding our network to serve more communities — new branches in Bahir Dar, Gondar, Dessie, and 12 other cities.',
    image: 'branch',
  },
  {
    id: 'n5',
    category: 'press',
    date: '2026-06-10',
    title: 'Partnership with World Bank for SME Financing Program',
    excerpt: 'A $50M partnership to provide affordable financing to Ethiopian small and medium enterprises.',
    image: 'partnership',
  },
  {
    id: 'n6',
    category: 'events',
    date: '2026-05-30',
    title: 'Amhara Bank Annual Customer Appreciation Day',
    excerpt: 'Join us on August 15th at the Hilton Addis Ababa as we celebrate our valued customers with prizes and networking.',
    image: 'customer',
  },
];

export interface Branch {
  id: string;
  type: 'branch' | 'atm';
  name: string;
  city: string;
  address: string;
  phone: string;
  hours: string;
  services: string[];
  lat: number;
  lng: number;
}

export const branches: Branch[] = [
  { id: 'b1', type: 'branch', name: 'Bole Main Branch', city: 'Addis Ababa', address: 'Bole Road, Near Edna Mall, Addis Ababa', phone: '+251 11 6 123 456', hours: 'Mon–Fri 8:00–17:00, Sat 8:00–13:00', services: ['Teller', 'ATM', 'Customer Service', 'Loans'], lat: 9.0084, lng: 38.7575 },
  { id: 'b2', type: 'branch', name: 'Piazza Branch', city: 'Addis Ababa', address: 'Piazza Area, Arada Subcity, Addis Ababa', phone: '+251 11 1 567 890', hours: 'Mon–Fri 8:00–17:00, Sat 8:00–13:00', services: ['Teller', 'ATM', 'Customer Service'], lat: 9.0320, lng: 38.7420 },
  { id: 'b3', type: 'branch', name: 'Merkato Branch', city: 'Addis Ababa', address: 'Merkato, Addis Ketema Subcity, Addis Ababa', phone: '+251 11 2 345 678', hours: 'Mon–Fri 8:00–17:00, Sat 8:00–13:00', services: ['Teller', 'ATM', 'Customer Service', 'Forex'], lat: 9.0310, lng: 38.7300 },
  { id: 'b4', type: 'branch', name: 'Bahir Dar Branch', city: 'Bahir Dar', address: 'Central Bahir Dar, Near Lake Tana, Bahir Dar', phone: '+251 58 2 201 234', hours: 'Mon–Fri 8:00–17:00, Sat 8:00–13:00', services: ['Teller', 'ATM', 'Customer Service', 'Loans', 'Forex'], lat: 11.5936, lng: 37.3907 },
  { id: 'b5', type: 'branch', name: 'Gondar Branch', city: 'Gondar', address: 'Downtown Gondar, Near Fasil Ghebbi, Gondar', phone: '+251 58 1 111 222', hours: 'Mon–Fri 8:00–17:00, Sat 8:00–13:00', services: ['Teller', 'ATM', 'Customer Service'], lat: 12.6000, lng: 37.4667 },
  { id: 'b6', type: 'branch', name: 'Dessie Branch', city: 'Dessie', address: 'Central Dessie, South Wollo, Dessie', phone: '+251 33 3 555 666', hours: 'Mon–Fri 8:00–17:00, Sat 8:00–13:00', services: ['Teller', 'ATM', 'Customer Service'], lat: 11.1333, lng: 39.6333 },
  { id: 'b7', type: 'branch', name: 'Hawassa Branch', city: 'Hawassa', address: 'Lakeside Hawassa, Near Hawassa University, Hawassa', phone: '+251 46 2 666 777', hours: 'Mon–Fri 8:00–17:00, Sat 8:00–13:00', services: ['Teller', 'ATM', 'Customer Service', 'Loans'], lat: 7.0546, lng: 38.4833 },
  { id: 'b8', type: 'branch', name: 'Mekelle Branch', city: 'Mekelle', address: 'Central Mekelle, Near Mekelle University, Mekelle', phone: '+251 34 4 401 555', hours: 'Mon–Fri 8:00–17:00, Sat 8:00–13:00', services: ['Teller', 'ATM', 'Customer Service', 'Forex'], lat: 13.4967, lng: 39.4667 },
  { id: 'b9', type: 'branch', name: 'Adama Branch', city: 'Adama', address: 'Central Adama, Near Adama University, Adama', phone: '+251 22 6 666 888', hours: 'Mon–Fri 8:00–17:00, Sat 8:00–13:00', services: ['Teller', 'ATM', 'Customer Service'], lat: 8.5400, lng: 39.2700 },
  { id: 'b10', type: 'branch', name: 'Jimma Branch', city: 'Jimma', address: 'Central Jimma, Near Jimma University, Jimma', phone: '+251 47 1 111 333', hours: 'Mon–Fri 8:00–17:00, Sat 8:00–13:00', services: ['Teller', 'ATM', 'Customer Service'], lat: 7.6750, lng: 36.8333 },
  { id: 'a1', type: 'atm', name: 'Bole Edna Mall ATM', city: 'Addis Ababa', address: 'Edna Mall, Bole Road, Addis Ababa', phone: 'N/A', hours: '24/7', services: ['Cash Withdrawal', 'Balance Inquiry', 'Mini Statement'], lat: 9.0090, lng: 38.7580 },
  { id: 'a2', type: 'atm', name: 'Megenagna ATM', city: 'Addis Ababa', address: 'Megenagna Circle, Addis Ababa', phone: 'N/A', hours: '24/7', services: ['Cash Withdrawal', 'Balance Inquiry'], lat: 9.0150, lng: 38.7650 },
  { id: 'a3', type: 'atm', name: 'Sarbet ATM', city: 'Addis Ababa', address: 'Sarbet Area, Addis Ababa', phone: 'N/A', hours: '24/7', services: ['Cash Withdrawal', 'Balance Inquiry', 'Mini Statement'], lat: 9.0250, lng: 38.7400 },
  { id: 'a4', type: 'atm', name: 'Bahir Dar Mall ATM', city: 'Bahir Dar', address: 'Bahir Dar Mall, Bahir Dar', phone: 'N/A', hours: '24/7', services: ['Cash Withdrawal', 'Balance Inquiry'], lat: 11.5940, lng: 37.3910 },
  { id: 'a5', type: 'atm', name: 'Hawassa Lakeside ATM', city: 'Hawassa', address: 'Lakeside, Hawassa', phone: 'N/A', hours: '24/7', services: ['Cash Withdrawal', 'Balance Inquiry', 'Mini Statement'], lat: 7.0550, lng: 38.4840 },
  { id: 'a6', type: 'atm', name: 'Mekelle University ATM', city: 'Mekelle', address: 'Mekelle University Campus, Mekelle', phone: 'N/A', hours: '24/7', services: ['Cash Withdrawal', 'Balance Inquiry'], lat: 13.4970, lng: 39.4670 },
];

export interface Vacancy {
  id: string;
  title: string;
  department: string;
  location: string;
  deadline: string;
  type: string;
  description: string;
  requirements: string[];
}

export const vacancies: Vacancy[] = [
  {
    id: 'v1',
    title: 'Senior Credit Analyst',
    department: 'Credit & Risk',
    location: 'Addis Ababa',
    deadline: '2026-08-30',
    type: 'Full-time',
    description: 'Lead credit analysis for corporate and SME loan portfolios, assess risk, and recommend lending decisions.',
    requirements: ['MBA or equivalent in Finance', '5+ years credit analysis experience', 'Strong analytical skills', 'Knowledge of Ethiopian banking regulations'],
  },
  {
    id: 'v2',
    title: 'Digital Banking Product Manager',
    department: 'Digital Innovation',
    location: 'Addis Ababa',
    deadline: '2026-09-15',
    type: 'Full-time',
    description: 'Drive the product roadmap for mobile and internet banking, from concept to launch and iteration.',
    requirements: ['BSc in Computer Science or related', '3+ years product management', 'Experience with fintech products', 'Agile methodology'],
  },
  {
    id: 'v3',
    title: 'Branch Manager — Gondar',
    department: 'Branch Operations',
    location: 'Gondar',
    deadline: '2026-08-20',
    type: 'Full-time',
    description: 'Oversee all branch operations, drive customer acquisition, and ensure service excellence.',
    requirements: ['BA in Management or related', '7+ years banking experience', 'Leadership skills', 'Customer-focused mindset'],
  },
  {
    id: 'v4',
    title: 'Customer Service Representative',
    department: 'Customer Experience',
    location: 'Multiple Cities',
    deadline: '2026-09-01',
    type: 'Full-time',
    description: 'Provide exceptional service to customers at the branch, handling inquiries, transactions, and issue resolution.',
    requirements: ['Diploma or BA in related field', 'Excellent communication skills', 'Amharic and English proficiency', 'Customer service experience preferred'],
  },
  {
    id: 'v5',
    title: 'Islamic Finance Specialist',
    department: 'Marhaba Banking',
    location: 'Addis Ababa',
    deadline: '2026-08-25',
    type: 'Full-time',
    description: 'Develop and manage Sharia-compliant banking products, ensuring compliance with Islamic finance principles.',
    requirements: ['Degree in Islamic Finance or Banking', '3+ years experience in Islamic banking', 'Knowledge of Sharia principles', 'Relevant certification preferred'],
  },
];

export interface PartnerBank {
  name: string;
  country: string;
}

export const partnerBanks: PartnerBank[] = [
  { name: 'Standard Bank', country: 'South Africa' },
  { name: 'Citibank N.A.', country: 'USA' },
  { name: 'Commerzbank', country: 'Germany' },
  { name: 'JP Morgan Chase', country: 'USA' },
  { name: 'Standard Chartered', country: 'UK' },
  { name: 'Bank of China', country: 'China' },
  { name: 'Dubai Islamic Bank', country: 'UAE' },
  { name: 'National Bank of Egypt', country: 'Egypt' },
];

export const accountTypes = [
  'Savings Account',
  'Current Account',
  'Fixed/Time Deposit',
  'Youth Account',
  'Women\'s Account',
  'Diaspora Account',
  'Foreign Currency Account',
  'Marhaba Interest-Free Account',
];
