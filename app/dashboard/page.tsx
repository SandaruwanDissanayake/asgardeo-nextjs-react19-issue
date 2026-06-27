// app/dashboard/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { User } from '@asgardeo/nextjs';

export default function DashboardPage() {
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      
      {/* 📡 Asgardeo User Component එක හරහා ආරක්ෂිතව දත්ත කියවනවා */}
      <User>
        {(user) => {
          
          // 🧠 React Render Side-Effect එකක් (Redirect) Safe විදිහට කරන්න useEffect එකක් පාවිච්චි කරනවා
          // මෙතනදී Render වෙන ගමන් State Update වෙන්නේ නැහැ!
          // eslint-disable-next-line react-hooks/rules-of-hooks
          useEffect(() => {
            // Asgardeo එකෙන් user object එක ලැබුණාම (ලොඩ් වී ඉවර වූ පසු)
            if (user !== undefined) {
              if (!user || (!user.userName && !user.email)) {
                // 🔒 යූසර් ලොග් වෙලා නැත්නම් කෙලින්ම හෝම් පේජ් එකට හරවනවා
                router.push('/');
              } else {
                // ✅ යූසර් ලොග් වෙලා නම් ලෝඩින් ස්ක්‍රීන් එක අයින් කරනවා
                setIsChecking(false);
              }
            }
          }, [user]);

          // ⏳ සෙෂන් එක චෙක් කරනකන් හෝ රීඩිරෙක්ට් වෙනකන් ලෝඩර් එක පෙන්වනවා
          if (isChecking || !user) {
            return (
              <div className="fixed inset-0 bg-slate-950 flex flex-col items-center justify-center text-slate-100 z-50">
                <div className="h-10 w-10 rounded-full border-4 border-slate-800 border-t-orange-500 animate-spin mb-4" />
                <p className="text-sm text-slate-400 font-medium animate-pulse">Verifying secure session...</p>
              </div>
            );
          }

          // 🎉 යූසර් ලොග් වෙලා ඉන්නවා නම් විතරක් පහත UI එක Render වෙනවා
          return (
            <>
              {/* 🌐 DASHBOARD HEADER */}
              <header className="w-full max-w-7xl mx-auto px-6 h-20 flex justify-between items-center border-b border-slate-900">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-orange-600 to-amber-500 flex items-center justify-center font-black text-white text-lg shadow-lg">
                    D
                  </div>
                  <span className="text-lg font-bold tracking-tight text-white">
                    Secure <span className="text-orange-500">Dashboard</span>
                  </span>
                </div>
                
                <div className="flex items-center gap-4">
                  <span className="text-xs font-medium text-slate-400 bg-slate-900 px-3 py-1.5 rounded-full border border-slate-800">
                    {user.email || user.userName}
                  </span>
                  <a 
                    href="/"
                    className="bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-medium px-4 py-2 rounded-full border border-slate-800 transition-all"
                  >
                    Back to Home
                  </a>
                </div>
              </header>

              {/* 🚀 DASHBOARD CONTENT */}
              <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-12">
                <div className="bg-slate-900/40 border border-slate-900 backdrop-blur-xl rounded-2xl p-6 sm:p-8 shadow-2xl">
                  
                  <div className="flex items-center gap-4 border-b border-slate-900 pb-6 mb-6">
                    <div className="h-16 w-16 rounded-2xl bg-gradient-to-tr from-orange-500 to-amber-400 flex items-center justify-center font-bold text-2xl text-white shadow-lg">
                      {(user.userName || "U").charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold text-white">Welcome, {user.displayName || user.userName}!</h2>
                      <p className="text-sm text-slate-500 font-mono mt-1">
                        Subject ID: <span className="text-orange-400">{user.sub || "N/A"}</span>
                      </p>
                    </div>
                  </div>

                  {/* USER SESSION DATA TABLE */}
                  <h3 className="text-sm font-semibold text-slate-400 tracking-wider uppercase mb-4">Decoded OIDC Claims</h3>
                  <div className="border border-slate-900 rounded-xl overflow-hidden bg-slate-950/50">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-900 bg-slate-900/20 text-slate-400 text-xs font-semibold uppercase">
                          <th className="p-4">Claim Key</th>
                          <th className="p-4">Value</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-900 text-sm font-mono text-slate-300">
                        <tr>
                          <td className="p-4 text-slate-500 font-sans font-medium">Username</td>
                          <td className="p-4 text-emerald-400">{user.userName || "N/A"}</td>
                        </tr>
                        {user.email && (
                          <tr>
                            <td className="p-4 text-slate-500 font-sans font-medium">Email Address</td>
                            <td className="p-4 text-blue-400">{user.email}</td>
                          </tr>
                        )}
                        <tr>
                          <td className="p-4 text-slate-500 font-sans font-medium">Session Status</td>
                          <td className="p-4">
                            <span className="px-2 py-0.5 rounded text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                              AUTHENTICATED
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                </div>
              </main>
            </>
          );
        }}
      </User>
    </div>
  );
}