import React from 'react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { STUDENTS, RECENT_TRANSACTIONS, SPENDING_DATA } from '../constants';
import { useNavigate } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto flex flex-col gap-8">
      {/* Quick Actions */}
      <section>
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button 
            onClick={() => navigate('/add-funds')}
            className="flex flex-col items-center justify-center gap-3 p-6 bg-white rounded-2xl border border-gray-100 hover:border-primary/50 hover:shadow-md transition-all group"
          >
            <div className="w-12 h-12 rounded-full bg-primary/10 text-green-700 flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-colors">
              <span className="material-symbols-outlined text-2xl">add_card</span>
            </div>
            <span className="font-semibold text-gray-700 text-sm">Add Funds</span>
          </button>
          
          <button 
             onClick={() => navigate('/students')}
             className="flex flex-col items-center justify-center gap-3 p-6 bg-white rounded-2xl border border-gray-100 hover:border-primary/50 hover:shadow-md transition-all group"
          >
            <div className="w-12 h-12 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-colors">
              <span className="material-symbols-outlined text-2xl">speed</span>
            </div>
            <span className="font-semibold text-gray-700 text-sm">Set Limits</span>
          </button>

          <button 
            onClick={() => navigate('/students')}
            className="flex flex-col items-center justify-center gap-3 p-6 bg-white rounded-2xl border border-gray-100 hover:border-primary/50 hover:shadow-md transition-all group"
          >
            <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-colors">
              <span className="material-symbols-outlined text-2xl">lock</span>
            </div>
            <span className="font-semibold text-gray-700 text-sm">Freeze Card</span>
          </button>

          <button 
            onClick={() => navigate('/reports')}
            className="flex flex-col items-center justify-center gap-3 p-6 bg-white rounded-2xl border border-gray-100 hover:border-primary/50 hover:shadow-md transition-all group"
          >
            <div className="w-12 h-12 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center group-hover:bg-gray-800 group-hover:text-white transition-colors">
              <span className="material-symbols-outlined text-2xl">description</span>
            </div>
            <span className="font-semibold text-gray-700 text-sm">Reports</span>
          </button>
        </div>
      </section>

      {/* Students & Stats */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Your Students</h3>
          <button onClick={() => navigate('/students')} className="text-sm font-bold text-primary hover:underline">Manage All</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {STUDENTS.map((student) => (
            <div 
                key={student.id} 
                onClick={() => navigate('/students')}
                className="bg-white rounded-2xl p-6 border border-gray-100 hover:border-primary/30 hover:shadow-lg hover:shadow-green-500/5 transition-all cursor-pointer group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                 <span className="material-symbols-outlined text-gray-400">arrow_forward</span>
              </div>
              <div className="flex items-center gap-4 mb-6">
                <div 
                    className="w-14 h-14 rounded-full bg-cover bg-center border-2 border-primary p-0.5"
                    style={{ backgroundImage: `url(${student.photoUrl})` }}
                ></div>
                <div>
                  <h4 className="font-bold text-lg text-gray-900">{student.name}</h4>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                    <span className="text-xs font-medium text-green-700">Card Active</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Wallet Balance</p>
                  <p className="text-3xl font-black text-gray-900 tracking-tight">UGX {student.balance.toLocaleString()}</p>
                </div>
                <div className="text-right">
                    <div className="flex gap-1 items-end h-8 mb-1">
                         {[40, 60, 30, 80, 50].map((h, i) => (
                             <div key={i} className={`w-1.5 rounded-t-sm ${i === 3 ? 'bg-primary' : 'bg-gray-200'}`} style={{ height: `${h}%` }}></div>
                         ))}
                    </div>
                    <span className="text-xs font-medium text-gray-400">-12% vs last week</span>
                </div>
              </div>
            </div>
          ))}

          {/* Add Student Placeholder */}
          <button 
            onClick={() => navigate('/add-student')}
            className="bg-transparent border-2 border-dashed border-gray-200 rounded-2xl p-6 flex flex-col items-center justify-center gap-4 hover:border-primary hover:bg-primary/5 transition-all group h-full min-h-[180px]"
          >
            <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-white group-hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-3xl">person_add</span>
            </div>
            <span className="font-bold text-gray-500 group-hover:text-primary">Add New Student</span>
          </button>
        </div>
      </section>

      {/* Analytics & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-gray-100">
           <div className="flex items-center justify-between mb-6">
             <h3 className="font-bold text-lg text-gray-900">Spending Analytics</h3>
             <select className="text-xs font-medium bg-gray-50 border-none rounded-lg py-1.5 pl-3 pr-8 text-gray-600 focus:ring-1 focus:ring-primary cursor-pointer">
               <option>Last 30 Days</option>
               <option>This Week</option>
             </select>
           </div>
           <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={SPENDING_DATA}>
                    <XAxis 
                        dataKey="day" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fontSize: 12, fill: '#9ca3af' }} 
                        dy={10}
                    />
                    <Tooltip 
                        formatter={(value) => [`UGX ${Number(value).toLocaleString()}`, 'Amount']}
                        cursor={{fill: '#f3f4f6'}}
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Bar dataKey="amount" radius={[4, 4, 0, 0]}>
                        {SPENDING_DATA.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index === 4 ? '#13ec13' : '#dcfce7'} />
                        ))}
                    </Bar>
                </BarChart>
              </ResponsiveContainer>
           </div>
        </div>

        {/* Activity Feed */}
        <div className="lg:col-span-1 bg-white rounded-2xl p-6 border border-gray-100 flex flex-col">
            <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-lg text-gray-900">Recent Activity</h3>
                <button className="text-primary hover:text-green-600">
                    <span className="material-symbols-outlined">history</span>
                </button>
            </div>
            <div className="flex-1 space-y-6 overflow-y-auto max-h-[300px] pr-2">
                {RECENT_TRANSACTIONS.map((tx) => (
                    <div key={tx.id} className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-full ${tx.iconBg} ${tx.iconColor} flex items-center justify-center shrink-0`}>
                            <span className="material-symbols-outlined text-lg">{tx.icon}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-start">
                                <p className="text-sm font-bold text-gray-900 truncate">{tx.merchant}</p>
                                <p className={`text-sm font-bold ${tx.type === 'credit' ? 'text-primary' : 'text-gray-900'}`}>
                                    {tx.type === 'debit' ? '-' : '+'} UGX {tx.amount.toLocaleString()}
                                </p>
                            </div>
                            <div className="flex justify-between items-center mt-0.5">
                                <p className="text-xs text-gray-500">{tx.date}</p>
                                <p className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-gray-50 text-gray-500">{tx.category}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;