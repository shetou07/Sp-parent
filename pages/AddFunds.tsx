import React, { useState } from 'react';
import { STUDENTS } from '../constants';
import { useNavigate } from 'react-router-dom';

const AddFunds: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedStudent, setSelectedStudent] = useState(STUDENTS[0]);
  const [amount, setAmount] = useState<string>('25000');
  const [method, setMethod] = useState<'momo' | 'card'>('momo');

  const handleKeypad = (val: string) => {
    if (val === 'back') {
      setAmount(prev => prev.slice(0, -1));
    } else if (val === '.') {
      if (!amount.includes('.')) setAmount(prev => prev + val);
    } else {
      setAmount(prev => prev + val);
    }
  };

  const handlePayment = () => {
    // Simulate API call
    setTimeout(() => setStep(3), 1500);
  };

  const Step1Input = () => (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-in">
        <div className="lg:col-span-7 flex flex-col gap-8">
            <div>
                <button onClick={() => navigate(-1)} className="text-gray-500 hover:text-primary text-sm font-medium flex items-center gap-1 mb-2">
                    <span className="material-symbols-outlined text-sm">arrow_back</span> Back
                </button>
                <h1 className="text-3xl md:text-4xl font-black tracking-tight text-gray-900 mb-2">Add Funds</h1>
                <p className="text-gray-500">Securely transfer money to your child's smart card.</p>
            </div>

            {/* Student Card */}
            <div className="bg-white border border-gray-100 rounded-2xl p-5 flex items-center gap-5 shadow-sm">
                <div className="relative">
                    <div 
                        className="w-16 h-16 rounded-full bg-cover bg-center border-2 border-white shadow-md"
                        style={{ backgroundImage: `url(${selectedStudent.photoUrl})` }}
                    ></div>
                    <div className="absolute -bottom-1 -right-1 bg-primary text-black text-[10px] font-bold px-2 py-0.5 rounded-full border border-white">ACTIVE</div>
                </div>
                <div className="flex-1">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Student Wallet</p>
                    <h3 className="text-xl font-bold text-gray-900">{selectedStudent.name}</h3>
                    <p className="text-sm text-gray-500">ID: #{selectedStudent.id}</p>
                </div>
                <div className="text-right hidden sm:block">
                    <p className="text-xs font-medium text-gray-400">Current Balance</p>
                    <p className="text-xl font-bold text-gray-900">UGX {selectedStudent.balance.toLocaleString()}</p>
                </div>
            </div>

            {/* Input Display */}
            <div className="py-6">
                <label className="block text-sm font-bold text-gray-400 mb-2">Enter Amount</label>
                <div className="relative group">
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 text-3xl font-bold text-gray-400 pl-4">UGX</span>
                    <input 
                        type="text" 
                        readOnly 
                        value={Number(amount).toLocaleString()} 
                        className="w-full bg-transparent border-b-2 border-gray-200 focus:border-primary outline-none text-6xl font-black text-gray-900 py-4 pl-24 pr-4 placeholder:text-gray-200"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 w-0.5 h-12 bg-primary animate-pulse"></div>
                </div>
                <div className="flex gap-3 mt-6 flex-wrap">
                     {[10000, 20000, 50000].map(val => (
                         <button 
                            key={val}
                            onClick={() => setAmount(val.toString())}
                            className="px-4 py-2 rounded-full bg-primary/10 text-green-800 font-bold text-sm hover:bg-primary hover:text-black transition-colors"
                         >
                            + {val.toLocaleString()}
                         </button>
                     ))}
                </div>
            </div>
        </div>

        {/* Keypad */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 shadow-xl shadow-gray-200/50 border border-gray-100 flex flex-col gap-6">
            <div className="grid grid-cols-3 gap-3">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, '.', 0].map((k) => (
                    <button 
                        key={k}
                        onClick={() => handleKeypad(k.toString())}
                        className="aspect-[3/2] rounded-xl bg-white border border-gray-200 shadow-sm hover:border-primary/50 hover:bg-gray-50 text-2xl font-bold text-gray-900 transition-all active:scale-95"
                    >
                        {k}
                    </button>
                ))}
                <button 
                    onClick={() => handleKeypad('back')}
                    className="aspect-[3/2] rounded-xl bg-red-50 border border-red-100 text-red-600 flex items-center justify-center hover:bg-red-100 transition-all active:scale-95"
                >
                    <span className="material-symbols-outlined">backspace</span>
                </button>
            </div>
            
            <button 
                onClick={() => setStep(2)}
                disabled={!amount || amount === '0'}
                className="w-full h-14 rounded-xl bg-primary hover:bg-[#0fdc0f] shadow-lg shadow-primary/20 text-black text-lg font-bold flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
                Continue <span className="material-symbols-outlined">arrow_forward</span>
            </button>
            
            <div className="flex justify-center gap-6 opacity-60">
                 <div className="flex items-center gap-1 text-xs font-bold text-gray-500">
                    <span className="material-symbols-outlined text-sm">lock</span> SSL Secure
                 </div>
                 <div className="h-4 w-px bg-gray-300"></div>
                 <div className="flex items-center gap-1 text-xs font-bold text-gray-500">
                    <span className="material-symbols-outlined text-sm">verified_user</span> Trusted Payment
                 </div>
            </div>
        </div>
    </div>
  );

  const Step2Payment = () => (
    <div className="max-w-3xl mx-auto animate-fade-in">
        <button onClick={() => setStep(1)} className="text-gray-500 hover:text-primary text-sm font-medium flex items-center gap-1 mb-6">
            <span className="material-symbols-outlined text-sm">arrow_back</span> Change Amount
        </button>
        
        <h1 className="text-3xl font-black text-gray-900 mb-2">Select Payment Method</h1>
        <p className="text-gray-500 mb-8">Choose how you want to pay UGX {Number(amount).toLocaleString()}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div 
                onClick={() => setMethod('momo')}
                className={`cursor-pointer rounded-2xl border-2 p-6 transition-all ${method === 'momo' ? 'border-primary bg-primary/5' : 'border-gray-100 bg-white hover:border-gray-300'}`}
            >
                <div className="flex justify-between items-start mb-4">
                    <div className="p-2 bg-yellow-100 text-yellow-800 rounded-lg">
                        <span className="material-symbols-outlined">smartphone</span>
                    </div>
                    {method === 'momo' && <span className="material-symbols-outlined text-primary font-bold">check_circle</span>}
                </div>
                <h3 className="font-bold text-lg mb-1">Mobile Money</h3>
                <p className="text-sm text-gray-500">MTN MoMo, Airtel Money</p>
            </div>

            <div 
                onClick={() => setMethod('card')}
                className={`cursor-pointer rounded-2xl border-2 p-6 transition-all ${method === 'card' ? 'border-primary bg-primary/5' : 'border-gray-100 bg-white hover:border-gray-300'}`}
            >
                 <div className="flex justify-between items-start mb-4">
                    <div className="p-2 bg-blue-100 text-blue-700 rounded-lg">
                        <span className="material-symbols-outlined">credit_card</span>
                    </div>
                    {method === 'card' && <span className="material-symbols-outlined text-primary font-bold">check_circle</span>}
                </div>
                <h3 className="font-bold text-lg mb-1">Credit / Debit Card</h3>
                <p className="text-sm text-gray-500">Visa, Mastercard.</p>
            </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100 mb-8">
            <div className="flex justify-between items-center mb-2">
                <span className="text-gray-500">Amount</span>
                <span className="font-bold">UGX {Number(amount).toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500">Transaction Fee (1%)</span>
                <span className="font-bold">UGX {(Number(amount) * 0.01).toLocaleString()}</span>
            </div>
            <div className="h-px bg-gray-100 my-4"></div>
             <div className="flex justify-between items-center text-lg">
                <span className="font-bold">Total Pay</span>
                <span className="font-black text-primary">UGX {(Number(amount) * 1.01).toLocaleString()}</span>
            </div>
        </div>

        <button 
            onClick={handlePayment}
            className="w-full h-14 rounded-xl bg-primary hover:bg-[#0fdc0f] shadow-lg shadow-primary/20 text-black text-lg font-bold flex items-center justify-center gap-2 transition-all"
        >
            Confirm & Pay
        </button>
    </div>
  );

  const Step3Receipt = () => (
    <div className="max-w-md mx-auto animate-fade-in flex flex-col items-center">
        <div className="size-20 bg-primary/20 text-primary rounded-full flex items-center justify-center mb-6">
            <span className="material-symbols-outlined text-4xl font-bold">check</span>
        </div>
        <h1 className="text-2xl font-black text-gray-900 mb-2">Payment Successful!</h1>
        <p className="text-gray-500 text-center mb-8">Funds have been added to {selectedStudent.name}'s wallet.</p>
        
        <div className="w-full bg-white rounded-2xl border border-gray-100 overflow-hidden mb-8 relative">
             {/* Jagged Edge Effect Simulation */}
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/50 to-primary"></div>
             
             <div className="p-8 flex flex-col items-center gap-4">
                 <p className="text-4xl font-black text-gray-900">UGX {Number(amount).toLocaleString()}</p>
                 <p className="text-xs text-gray-400 uppercase tracking-widest">Total Paid</p>
             </div>
             
             <div className="border-t border-dashed border-gray-200 p-6 space-y-3 bg-gray-50/50">
                 <div className="flex justify-between text-sm">
                     <span className="text-gray-500">Reference ID</span>
                     <span className="font-mono font-bold">#SP-882910</span>
                 </div>
                 <div className="flex justify-between text-sm">
                     <span className="text-gray-500">Date</span>
                     <span className="font-bold">Oct 24, 2023, 10:30 AM</span>
                 </div>
                 <div className="flex justify-between text-sm">
                     <span className="text-gray-500">Payment Method</span>
                     <span className="font-bold flex items-center gap-1">
                        {method === 'momo' ? 'Mobile Money' : 'Visa •••• 4242'}
                     </span>
                 </div>
                 <div className="flex justify-between text-sm pt-2">
                     <span className="text-gray-500 font-bold">New Balance</span>
                     <span className="font-bold text-primary">UGX {(selectedStudent.balance + Number(amount)).toLocaleString()}</span>
                 </div>
             </div>
        </div>

        <div className="flex gap-4 w-full">
            <button onClick={() => navigate('/')} className="flex-1 py-3 border border-gray-200 rounded-xl font-bold hover:bg-gray-50">Dashboard</button>
            <button className="flex-1 py-3 bg-primary text-black rounded-xl font-bold hover:bg-[#0fdc0f] shadow-lg shadow-primary/20">Download Receipt</button>
        </div>
    </div>
  );

  return (
    <div className="w-full">
      {step === 1 && <Step1Input />}
      {step === 2 && <Step2Payment />}
      {step === 3 && <Step3Receipt />}
    </div>
  );
};

export default AddFunds;