import { Student, Transaction, ChartData } from './types';

export const STUDENTS: Student[] = [
  {
    id: "ST-UG-4829",
    name: "Kirabo Joy",
    grade: "Primary 5",
    photoUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDMa1e3GMki9sxQfn8lsu-jqCIwxDJGOArHjv7-Xqux3BykPhjnKCqC9nd5TMK0Q8Pczg8RFTw1hcy6W7iWuy_p8w4fMGQUfGoTsCUEmjb5N8yowC5jud_skPYR2GV0e1QQe8SoGmVxEEy_gbuTRczRUCx_E2MsELprrJUxCG_tgmQ4TaiwPGSGMBxy3Ntor0luz86wJbojnHy0p95eK0j6NVrh1ZoXY_y1X-Mi4Yypttqvu6VEOVkW1dDIsb3EmM56tlajCCKqBXO5",
    balance: 45000,
    status: 'Active',
    dailyLimit: 20000,
    weeklyLimit: 100000,
    spentToday: 5000,
    spentWeek: 45000,
    cardNumber: "4291",
    validThru: "12/26"
  },
  {
    id: "ST-UG-4830",
    name: "Okello David",
    grade: "Primary 3",
    photoUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDtCmSGvujXZTPv413nybKtA1ffLZrZpYQK4CVsW_Ma7j4KBiYzvM6h3Wy9JD6_nV-AIDVnnGON2DPfgLmmXIE1FL3AGUIUC1n6XLMq2EBgU8tVaJ0CHHUk_lCFCgeaLZLEYILPdGu-9Wjj8qePtTQV4NraPgQuOv918aT8NOzuV-iDa_QXHRYn5Umqn-o9w61c0oJ_tTmfQD6yYWAKq0KRk6n1pbQuRw6Jv330wrBDMwn4EPy0GsuOBwO_Gd7Rbl9rhBgQ5Ii_37IM",
    balance: 12500,
    status: 'Active',
    dailyLimit: 15000,
    weeklyLimit: 75000,
    spentToday: 5500,
    spentWeek: 22000,
    cardNumber: "8291",
    validThru: "10/27"
  }
];

export const RECENT_TRANSACTIONS: Transaction[] = [
  {
    id: "TRX-8821",
    merchant: "School Canteen",
    date: "Today, 1:00 PM",
    amount: 5000,
    type: "debit",
    category: "Food",
    status: "Successful",
    icon: "restaurant",
    iconBg: "bg-orange-100",
    iconColor: "text-orange-600"
  },
  {
    id: "TRX-8820",
    merchant: "Aristoc Booklex",
    date: "Yesterday, 4:00 PM",
    amount: 25000,
    type: "debit",
    category: "Supplies",
    status: "Successful",
    icon: "menu_book",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600"
  },
  {
    id: "TRX-8819",
    merchant: "Wallet Top-up",
    date: "Oct 20, 9:00 AM",
    amount: 100000,
    type: "credit",
    category: "Deposit",
    status: "Successful",
    icon: "account_balance_wallet",
    iconBg: "bg-green-100",
    iconColor: "text-green-600"
  },
  {
    id: "TRX-8818",
    merchant: "School Shuttle",
    date: "Oct 19, 7:30 AM",
    amount: 3000,
    type: "debit",
    category: "Transport",
    status: "Successful",
    icon: "directions_bus",
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600"
  }
];

export const SPENDING_DATA: ChartData[] = [
  { day: 'Mon', amount: 40000 },
  { day: 'Tue', amount: 65000 },
  { day: 'Wed', amount: 30000 },
  { day: 'Thu', amount: 85000 },
  { day: 'Fri', amount: 55000 },
  { day: 'Sat', amount: 45000 },
  { day: 'Sun', amount: 25000 },
];