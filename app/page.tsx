// app/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { 
  SignedIn, 
  SignedOut, 
  SignInButton, 
  SignOutButton, 
  User,
  UserDropdown, 
  UserProfile
} from '@asgardeo/nextjs';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      
      {/* 🌐 NAVIGATION BAR */}
      <header className="w-full max-w-7xl mx-auto px-6 h-20 flex justify-between items-center border-b border-slate-900">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-orange-600 to-amber-500 flex items-center justify-center font-black text-white text-lg shadow-lg shadow-orange-500/20">
            A
          </div>
          <span className="text-lg font-bold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
            Asgardeo <span className="text-orange-500">Starter</span>
          </span>
        </div>
        
        <div className="flex items-center gap-4">
          <SignedIn>
            <div className="flex items-center gap-3 bg-slate-900/50 pl-3 pr-1 py-1 rounded-full border border-slate-800">
              <User>
                {(user) => (
                  <span className="text-xs font-medium text-slate-400">
                    {user?.email || user?.userName}
                  </span>
                )}
              </User>
              <UserDropdown />
            </div>
            {/* 🚪 Nav Bar Sign Out Button */}
            <SignOutButton className="cursor-pointer bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-medium px-4 py-2 rounded-full border border-slate-800 transition-all inline-block" />
          </SignedIn>
          <SignedOut>
            {/* 🔑 Nav Bar Sign In Button */}
            <SignInButton className="cursor-pointer bg-orange-600 hover:bg-orange-500 text-white text-xs font-medium px-4 py-2 rounded-full transition-all shadow-lg shadow-orange-600/10 inline-block" />
          </SignedOut>
        </div>
      </header>

      {/* 🚀 MAIN CONTENT */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-12 flex flex-col lg:flex-row gap-12 items-center justify-center">
        
        {/* LEFT SIDE: MARKETING / INFO */}
        <div className="flex-1 text-center lg:text-left max-w-xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-orange-500/10 text-orange-400 border border-orange-500/20 mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-orange-500 animate-pulse" />
            Official @asgardeo/nextjs B2C Starter
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-6 leading-tight">
            Next-Gen Auth for <br />
            <span className="bg-gradient-to-r from-orange-500 via-amber-400 to-yellow-300 bg-clip-text text-transparent">
              Next.js 16+ Applications
            </span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg mb-8 leading-relaxed">
            A production-ready blueprint showcasing OIDC integration, server-side proxy token security, and seamless client-side user experience with WSO2 Asgardeo.
          </p>
          
          {/* FEATURES GRID */}
          <div className="grid grid-cols-2 gap-4 text-left">
            {[
              { title: "Server-Side Security", desc: "Token exchange via secure proxy" },
              { title: "Next.js 16 Optimized", desc: "Native App Router compatibility" },
              { title: "Built-in UI Components", desc: "Pre-styled buttons and profile forms" },
              { title: "B2C Identity Cloud", desc: "Powered by WSO2 Enterprise IAM" }
            ].map((feat, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-900/30 border border-slate-900">
                <h4 className="text-sm font-semibold text-slate-200 mb-1">{feat.title}</h4>
                <p className="text-xs text-slate-500">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE: AUTHENTICATION CARD / DASHBOARD */}
        <div className="w-full max-w-md bg-slate-900/40 border border-slate-900 backdrop-blur-xl rounded-2xl p-6 sm:p-8 shadow-2xl shadow-black/40">
          
          {/* WHEN SIGNED OUT */}
          <SignedOut>
            <div className="text-center py-6">
              <div className="h-14 w-14 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto mb-4 text-2xl">
                🔒
              </div>
              <h3 className="text-xl font-bold text-slate-200 mb-2">Access Protected Area</h3>
              <p className="text-sm text-slate-500 mb-6">
                Sign in with your Asgardeo account to experience full profile management and session control.
              </p>
              {/* 🛠️ ප්‍රධාන Sign In බටන් එක කෙලින්ම Style කලා */}
              <SignInButton className="w-full text-center cursor-pointer bg-orange-600 hover:bg-orange-500 text-white font-medium py-3 rounded-xl transition-all shadow-lg shadow-orange-600/20 active:scale-[0.98]">
                Sign In with Asgardeo
              </SignInButton>
            </div>
          </SignedOut>

          {/* WHEN SIGNED IN */}
          <SignedIn>
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-16">
                <div className="h-10 w-10 rounded-full border-4 border-slate-800 border-t-orange-500 animate-spin mb-4" />
                <p className="text-sm text-slate-400 animate-pulse font-medium">Securing session & profiles...</p>
              </div>
            ) : (
              <User>
                {(user) => (
                  <div>
                    <div className="flex items-center gap-4 border-b border-slate-900 pb-5 mb-5">
                      <div className="h-12 w-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-lg text-orange-400 shadow-inner">
                        {(user?.firstName || user?.userName || "U").charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-200 text-base">
                          Welcome back, {user?.firstName || user?.userName}!
                        </h3>
                        <p className="text-xs text-slate-500 truncate max-w-[220px] font-mono">
                          ID: {user?.sub}
                        </p>
                      </div>
                    </div>
                    
                    {/* ASGARDEO PROFILE WRAPPER */}
                    <div className="prose prose-invert max-h-[360px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-slate-800">
                      <UserProfile />
                    </div>
                  </div>
                )}
              </User>
            )}
          </SignedIn>

        </div>
      </main>

      {/* 📝 FOOTER */}
      <footer className="w-full text-center py-6 border-t border-slate-900 text-xs text-slate-600 mt-auto">
        Released under Apache-2.0 License • Crafted as an Official Ecosystem Contribution
      </footer>
    </div>
  );
}