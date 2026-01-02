export interface Transaction {
  id: string;
  merchant: string;
  date: string;
  amount: number;
  type: 'debit' | 'credit';
  category: 'Food' | 'Transport' | 'Supplies' | 'Deposit' | 'Misc' | 'Education';
  status: 'Successful' | 'Pending' | 'Failed';
  icon: string;
  iconBg: string;
  iconColor: string;
}

export interface Student {
  id: string;
  name: string;
  grade: string;
  photoUrl: string;
  balance: number;
  status: 'Active' | 'Frozen' | 'Inactive';
  dailyLimit: number;
  weeklyLimit: number;
  spentToday: number;
  spentWeek: number;
  cardNumber: string;
  validThru: string;
}

export interface ChartData {
  day: string;
  amount: number;
}