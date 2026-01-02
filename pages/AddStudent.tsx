import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AddStudent: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
        setLoading(false);
        navigate('/');
    }, 2000);
  };

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
        <button onClick={() => navigate(-1)} className="text-gray-500 hover:text-primary text-sm font-medium flex items-center gap-1 mb-6">
            <span className="material-symbols-outlined text-sm">arrow_back</span> Cancel
        </button>

        <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-xl shadow-gray-200/50">
            <div className="mb-8">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center text-green-700 mb-4">
                    <span className="material-symbols-outlined text-3xl">person_add</span>
                </div>
                <h1 className="text-3xl font-black text-gray-900 mb-2">Add New Student</h1>
                <p className="text-gray-500">Register a new student account to manage their expenses.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <label className="block">
                        <span className="text-sm font-bold text-gray-700">Full Name</span>
                        <input required type="text" placeholder="e.g. Kato John" className="mt-1 block w-full rounded-xl border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 focus:border-primary focus:bg-white focus:ring-1 focus:ring-primary transition-all" />
                    </label>
                    <label className="block">
                        <span className="text-sm font-bold text-gray-700">Date of Birth</span>
                        <input required type="date" className="mt-1 block w-full rounded-xl border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 focus:border-primary focus:bg-white focus:ring-1 focus:ring-primary transition-all" />
                    </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <label className="block">
                        <span className="text-sm font-bold text-gray-700">School Name</span>
                        <select className="mt-1 block w-full rounded-xl border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 focus:border-primary focus:bg-white focus:ring-1 focus:ring-primary transition-all cursor-pointer">
                            <option>Kampala Parents School</option>
                            <option>Greenhill Academy</option>
                            <option>City Parents School</option>
                            <option>Other</option>
                        </select>
                    </label>
                    <label className="block">
                        <span className="text-sm font-bold text-gray-700">Student ID / Reg No.</span>
                        <input required type="text" placeholder="e.g. ST-2023-001" className="mt-1 block w-full rounded-xl border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 focus:border-primary focus:bg-white focus:ring-1 focus:ring-primary transition-all" />
                    </label>
                </div>

                <div className="border-t border-gray-100 pt-6">
                     <h3 className="font-bold text-lg text-gray-900 mb-4">Card Linking</h3>
                     <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 flex items-start gap-3">
                         <input type="checkbox" id="link-card" className="mt-1 rounded text-primary focus:ring-primary" defaultChecked />
                         <label htmlFor="link-card" className="cursor-pointer">
                             <span className="block font-bold text-gray-900">Issue New Smart Card</span>
                             <span className="block text-sm text-gray-500 mt-1">A generic NFC card will be assigned. You can link a specific card later in settings.</span>
                         </label>
                     </div>
                </div>

                <div className="pt-4">
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full py-4 bg-primary text-black font-bold rounded-xl shadow-lg shadow-primary/20 hover:bg-green-500 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {loading ? (
                            <>
                                <span className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin"></span>
                                Registering...
                            </>
                        ) : (
                            'Create Account'
                        )}
                    </button>
                    <p className="text-center text-xs text-gray-400 mt-4">
                        By clicking "Create Account", you agree to our Terms of Service.
                    </p>
                </div>
            </form>
        </div>
    </div>
  );
};

export default AddStudent;