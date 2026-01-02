import React, { useState } from 'react';

const Settings: React.FC = () => {
  const [notifications, setNotifications] = useState({
    email: true,
    sms: true,
    promo: false
  });

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8 animate-fade-in">
      <div>
         <h1 className="text-3xl font-black text-gray-900">Settings</h1>
         <p className="text-gray-500">Manage your profile, security, and preferences.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         {/* Sidebar Menu */}
         <div className="lg:col-span-1">
             <div className="bg-white rounded-2xl border border-gray-100 p-2 space-y-1">
                 <button className="w-full text-left px-4 py-3 rounded-xl bg-primary/10 text-green-900 font-bold flex items-center gap-3">
                    <span className="material-symbols-outlined">person</span> Profile
                 </button>
                 <button className="w-full text-left px-4 py-3 rounded-xl hover:bg-gray-50 text-gray-600 font-medium flex items-center gap-3 transition-colors">
                    <span className="material-symbols-outlined">notifications</span> Notifications
                 </button>
                 <button className="w-full text-left px-4 py-3 rounded-xl hover:bg-gray-50 text-gray-600 font-medium flex items-center gap-3 transition-colors">
                    <span className="material-symbols-outlined">security</span> Security
                 </button>
                 <button className="w-full text-left px-4 py-3 rounded-xl hover:bg-gray-50 text-gray-600 font-medium flex items-center gap-3 transition-colors">
                    <span className="material-symbols-outlined">help</span> Support
                 </button>
             </div>
         </div>

         {/* Content Area */}
         <div className="lg:col-span-2 space-y-8">
             
             {/* Profile Section */}
             <section className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8">
                 <h2 className="text-xl font-bold text-gray-900 mb-6">Profile Information</h2>
                 <div className="flex items-center gap-6 mb-8">
                     <div 
                        className="w-20 h-20 rounded-full bg-cover bg-center border-2 border-gray-100"
                        style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBDP1dQfoya9d2SsefVtinKEpsz48FgvFBqleU0QOwMYr_SSC5hpYmhpayhZDtTAqfkiiRFPigTz54hXSjqLaE7qZT5C0DEwPRT6LJnTK6PY3btu_Qj_A_TJmgnNemtXeLziJGrHBxNb7gJ3BS339ThQrpfzv-K9vHantxZDe9wCYzhxQiSVsUSHToA2wneZW2tySjFE9gaeWVo217ivg3ywsXxKsed0xWGW0N63_Vbnq78UJbvYAWuA8RqTpBRla5fn0B0o9l-8s3z")' }}
                     ></div>
                     <div>
                         <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-bold text-gray-700 hover:bg-gray-50 transition-colors">Change Photo</button>
                         <p className="text-xs text-gray-400 mt-2">JPG, GIF or PNG. Max size 800K</p>
                     </div>
                 </div>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <label className="block">
                         <span className="text-sm font-bold text-gray-700">First Name</span>
                         <input type="text" defaultValue="Sarah" className="mt-1 block w-full rounded-lg border-gray-200 bg-gray-50 px-4 py-2 text-gray-900 focus:border-primary focus:bg-white focus:ring-1 focus:ring-primary" />
                     </label>
                     <label className="block">
                         <span className="text-sm font-bold text-gray-700">Last Name</span>
                         <input type="text" defaultValue="Namuddu" className="mt-1 block w-full rounded-lg border-gray-200 bg-gray-50 px-4 py-2 text-gray-900 focus:border-primary focus:bg-white focus:ring-1 focus:ring-primary" />
                     </label>
                     <label className="block md:col-span-2">
                         <span className="text-sm font-bold text-gray-700">Email Address</span>
                         <input type="email" defaultValue="sarah.namuddu@example.com" className="mt-1 block w-full rounded-lg border-gray-200 bg-gray-50 px-4 py-2 text-gray-900 focus:border-primary focus:bg-white focus:ring-1 focus:ring-primary" />
                     </label>
                     <label className="block md:col-span-2">
                         <span className="text-sm font-bold text-gray-700">Phone Number</span>
                         <input type="tel" defaultValue="+256 772 123 456" className="mt-1 block w-full rounded-lg border-gray-200 bg-gray-50 px-4 py-2 text-gray-900 focus:border-primary focus:bg-white focus:ring-1 focus:ring-primary" />
                     </label>
                 </div>
                 
                 <div className="mt-8 flex justify-end">
                     <button className="px-6 py-2 bg-primary text-black font-bold rounded-lg hover:bg-green-500 shadow-lg shadow-green-500/20 transition-all">Save Changes</button>
                 </div>
             </section>

             {/* Notifications Section */}
             <section className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8">
                 <h2 className="text-xl font-bold text-gray-900 mb-6">Notifications</h2>
                 <div className="space-y-4">
                     <div className="flex items-center justify-between py-2">
                         <div>
                             <p className="font-bold text-gray-900">Email Notifications</p>
                             <p className="text-sm text-gray-500">Receive daily summaries and alerts.</p>
                         </div>
                         <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" checked={notifications.email} onChange={(e) => setNotifications({...notifications, email: e.target.checked})} className="sr-only peer" />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                         </label>
                     </div>
                     <div className="flex items-center justify-between py-2 border-t border-gray-100">
                         <div>
                             <p className="font-bold text-gray-900">SMS Alerts</p>
                             <p className="text-sm text-gray-500">Instant alerts for transactions over UGX 50k.</p>
                         </div>
                         <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" checked={notifications.sms} onChange={(e) => setNotifications({...notifications, sms: e.target.checked})} className="sr-only peer" />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                         </label>
                     </div>
                     <div className="flex items-center justify-between py-2 border-t border-gray-100">
                         <div>
                             <p className="font-bold text-gray-900">Marketing & Promos</p>
                             <p className="text-sm text-gray-500">Receive offers from our partners.</p>
                         </div>
                         <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" checked={notifications.promo} onChange={(e) => setNotifications({...notifications, promo: e.target.checked})} className="sr-only peer" />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                         </label>
                     </div>
                 </div>
             </section>
         </div>
      </div>
    </div>
  );
};

export default Settings;