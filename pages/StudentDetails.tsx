import React, { useState } from 'react';
import { STUDENTS } from '../constants';
import { useNavigate } from 'react-router-dom';

const StudentDetails: React.FC = () => {
  const student = STUDENTS[0]; // Using first student for demo
  const navigate = useNavigate();
  const [isCardFrozen, setIsCardFrozen] = useState(false);
  const [dailyLimitEnabled, setDailyLimitEnabled] = useState(true);

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8">
      {/* Breadcrumb */}
      <nav className="flex items-center text-sm text-gray-500">
        <button onClick={() => navigate('/')} className="hover:text-primary">Dashboard</button>
        <span className="mx-2">/</span>
        <button className="hover:text-primary">Students</button>
        <span className="mx-2">/</span>
        <span className="font-bold text-gray-900">{student.name}</span>
      </nav>

      {/* Header Profile */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
        
        <div className="relative z-10 flex flex-col sm:flex-row gap-6 items-center sm:items-start">
             <div className="relative">
                <div 
                    className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-cover bg-center border-4 border-white shadow-lg"
                    style={{ backgroundImage: `url(${student.photoUrl})` }}
                ></div>
                <div className="absolute bottom-1 right-1 bg-primary text-black text-[10px] font-bold px-2 py-0.5 rounded-full border border-white">ACTIVE</div>
             </div>

             <div className="text-center sm:text-left flex-1">
                <h1 className="text-3xl font-bold text-gray-900">{student.name}</h1>
                <p className="text-gray-500 font-medium">{student.grade} • ID: #{student.id}</p>
                
                <div className="mt-4 flex flex-wrap justify-center sm:justify-start gap-2">
                     <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-green-50 text-green-700 text-xs font-medium border border-green-100">
                        <span className="material-symbols-outlined text-sm">check_circle</span> Good Standing
                     </span>
                     <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gray-50 text-gray-600 text-xs font-medium border border-gray-100">
                        <span className="material-symbols-outlined text-sm">history</span> Last Purchase: UGX 4,500
                     </span>
                </div>
             </div>

             <div className="text-center sm:text-right">
                <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">Available Balance</p>
                <p className="text-4xl font-black text-gray-900 tracking-tighter">UGX {student.balance.toLocaleString()}</p>
                <button 
                    onClick={() => navigate('/add-funds')}
                    className="mt-2 bg-black text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-gray-800 transition-colors"
                >
                    Top Up
                </button>
             </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         {/* Limits Configuration */}
         <div className="flex flex-col gap-6">
            <h2 className="text-xl font-bold text-gray-900">Spending Limits</h2>
            
            {/* Daily Limit */}
            <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
                <div className="flex justify-between items-start mb-6">
                    <div className="flex gap-3">
                        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                            <span className="material-symbols-outlined">today</span>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg text-gray-900">Daily Limit</h3>
                            <p className="text-xs text-gray-500">Resets daily at 00:00</p>
                        </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" checked={dailyLimitEnabled} onChange={(e) => setDailyLimitEnabled(e.target.checked)} className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                </div>

                <div className={`transition-opacity duration-200 ${dailyLimitEnabled ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}>
                    <div className="relative mb-4">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-bold text-sm">UGX</span>
                        <input 
                            type="number" 
                            defaultValue="20000"
                            className="w-full pl-12 pr-4 py-3 rounded-lg border-gray-300 focus:border-primary focus:ring-primary text-xl font-bold text-gray-900" 
                        />
                    </div>
                    
                    <div className="mt-6 pt-4 border-t border-dashed border-gray-200">
                        <div className="flex justify-between text-sm mb-2">
                            <span className="font-medium text-gray-500">Spent Today</span>
                            <span className="font-bold text-gray-900">UGX {student.spentToday.toLocaleString()} / 20,000</span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-2">
                             <div className="bg-primary h-2 rounded-full" style={{ width: '25%' }}></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Notifications */}
            <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined text-orange-500">notifications_active</span>
                    Alerts
                </h3>
                <div className="space-y-4">
                    <label className="flex items-start gap-3 cursor-pointer">
                        <input type="checkbox" className="mt-1 rounded border-gray-300 text-primary focus:ring-primary" />
                        <div>
                            <p className="font-medium text-gray-900">SMS Alerts</p>
                            <p className="text-xs text-gray-500">Get notified when limit is reached.</p>
                        </div>
                    </label>
                </div>
            </div>
         </div>

         {/* Card Security */}
         <div className="flex flex-col gap-6">
            <h2 className="text-xl font-bold text-gray-900">Security Controls</h2>
            
            <div className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm">
                 <div className="p-6 border-b border-gray-100 bg-gray-50/50">
                    <div className="flex items-center justify-between">
                         <h3 className="font-bold text-lg text-gray-900">Card Status</h3>
                         <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${isCardFrozen ? 'bg-gray-200 text-gray-600' : 'bg-green-100 text-green-700'}`}>
                             {isCardFrozen ? 'Frozen' : 'Active'}
                         </span>
                    </div>
                 </div>
                 
                 <div className="p-8 flex flex-col items-center text-center">
                    <div className="w-full aspect-[1.58] rounded-xl bg-black mb-6 relative overflow-hidden p-6 text-white shadow-xl max-w-sm mx-auto group">
                        <div className={`absolute inset-0 bg-black/60 backdrop-blur-sm z-10 flex items-center justify-center transition-opacity duration-300 ${isCardFrozen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                            <span className="material-symbols-outlined text-4xl">lock</span>
                        </div>
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-2xl"></div>
                        <div className="relative z-0 flex flex-col justify-between h-full">
                            <div className="flex justify-between items-start">
                                <span className="font-bold text-xs tracking-widest text-primary">STUDENT PESA</span>
                                <span className="material-symbols-outlined text-2xl opacity-80">contactless</span>
                            </div>
                            <div className="flex items-center gap-2 my-2">
                                <div className="w-10 h-8 bg-yellow-200 rounded opacity-80"></div>
                            </div>
                            <p className="font-mono text-xl tracking-widest mb-4">**** **** **** {student.cardNumber}</p>
                            <div className="flex justify-between items-end">
                                <div className="text-left">
                                    <p className="text-[10px] opacity-60 uppercase">Holder</p>
                                    <p className="font-bold text-sm tracking-wider uppercase">{student.name}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] opacity-60 uppercase">Expires</p>
                                    <p className="font-bold text-sm">{student.validThru}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <p className="text-sm text-gray-500 mb-6 max-w-xs">
                        {isCardFrozen 
                            ? "Card is currently frozen. No transactions can be made." 
                            : "Card is active and can be used at any supported terminal."}
                    </p>

                    <button 
                        onClick={() => setIsCardFrozen(!isCardFrozen)}
                        className={`w-full max-w-sm py-3 px-4 rounded-lg font-bold flex items-center justify-center gap-2 transition-all ${
                            isCardFrozen 
                            ? 'bg-black text-white hover:bg-gray-800' 
                            : 'bg-white border border-red-200 text-red-600 hover:bg-red-50'
                        }`}
                    >
                        <span className="material-symbols-outlined">
                            {isCardFrozen ? 'lock_open' : 'ac_unit'}
                        </span>
                        {isCardFrozen ? 'Unfreeze Card' : 'Freeze Card Now'}
                    </button>
                 </div>
            </div>

            <button className="w-full py-4 bg-primary hover:bg-green-500 text-black font-bold rounded-xl shadow-lg shadow-green-500/20 transition-all active:scale-[0.98]">
                Save Changes
            </button>
         </div>
      </div>
    </div>
  );
};

export default StudentDetails;