import React, { useState } from 'react';
import { RECENT_TRANSACTIONS } from '../constants';
import { useNavigate } from 'react-router-dom';

const Reports: React.FC = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'All' | 'Debit' | 'Credit'>('All');
  
  // Mocking more data for reports
  const allTransactions = [...RECENT_TRANSACTIONS, ...RECENT_TRANSACTIONS, ...RECENT_TRANSACTIONS].map((t, i) => ({
    ...t,
    id: `${t.id}-${i}`,
  }));

  const filteredTransactions = filter === 'All' 
    ? allTransactions 
    : allTransactions.filter(t => t.type.toLowerCase() === filter.toLowerCase());

  const totalSpent = allTransactions
    .filter(t => t.type === 'debit')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const totalDeposited = allTransactions
    .filter(t => t.type === 'credit')
    .reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h1 className="text-3xl font-black text-gray-900">Financial Reports</h1>
           <p className="text-gray-500">Track spending habits and transaction history.</p>
        </div>
        <div className="flex gap-2">
            <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-gray-50">
                <span className="material-symbols-outlined text-lg">calendar_today</span> Oct 2023
            </button>
            <button className="px-4 py-2 bg-black text-white rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-gray-800 shadow-lg shadow-black/20">
                <span className="material-symbols-outlined text-lg">download</span> Export
            </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-red-50 text-red-600 flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">trending_down</span>
            </div>
            <div>
                <p className="text-sm font-medium text-gray-500">Total Spent</p>
                <p className="text-3xl font-black text-gray-900">UGX {totalSpent.toLocaleString()}</p>
            </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-green-50 text-green-600 flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">trending_up</span>
            </div>
            <div>
                <p className="text-sm font-medium text-gray-500">Total Deposited</p>
                <p className="text-3xl font-black text-gray-900">UGX {totalDeposited.toLocaleString()}</p>
            </div>
        </div>
      </div>

      {/* Transactions List */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-bold text-lg text-gray-900">Transaction History</h2>
            <div className="flex bg-gray-100 rounded-lg p-1">
                {['All', 'Debit', 'Credit'].map(f => (
                    <button 
                        key={f}
                        onClick={() => setFilter(f as any)}
                        className={`px-4 py-1.5 rounded-md text-sm font-bold transition-all ${filter === f ? 'bg-white text-black shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
                    >
                        {f}
                    </button>
                ))}
            </div>
        </div>
        
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-600">
                <thead className="bg-gray-50 text-gray-900 font-bold uppercase text-xs tracking-wider">
                    <tr>
                        <th className="p-6">Transaction Details</th>
                        <th className="p-6">Category</th>
                        <th className="p-6">Date</th>
                        <th className="p-6">Status</th>
                        <th className="p-6 text-right">Amount</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                    {filteredTransactions.map((tx) => (
                        <tr key={tx.id} className="hover:bg-gray-50/50 transition-colors">
                            <td className="p-6">
                                <div className="flex items-center gap-3">
                                    <div className={`w-8 h-8 rounded-full ${tx.iconBg} ${tx.iconColor} flex items-center justify-center`}>
                                        <span className="material-symbols-outlined text-base">{tx.icon}</span>
                                    </div>
                                    <span className="font-bold text-gray-900">{tx.merchant}</span>
                                </div>
                            </td>
                            <td className="p-6">
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                                    {tx.category}
                                </span>
                            </td>
                            <td className="p-6">{tx.date}</td>
                            <td className="p-6">
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-green-50 text-green-700">
                                    <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> {tx.status}
                                </span>
                            </td>
                            <td className={`p-6 text-right font-bold ${tx.type === 'credit' ? 'text-primary' : 'text-gray-900'}`}>
                                {tx.type === 'debit' ? '-' : '+'} UGX {tx.amount.toLocaleString()}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        
        <div className="p-6 border-t border-gray-100 flex justify-center">
            <button className="text-sm font-bold text-gray-500 hover:text-primary transition-colors">Load More Transactions</button>
        </div>
      </div>
    </div>
  );
};

export default Reports;