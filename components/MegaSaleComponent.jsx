
import React from "react";

const MegaSaleComponent = () => {
  return (
    <div className="w-full flex justify-center pt-8 pb-8">
      <div className="w-full max-w-[1100px] bg-gradient-to-b from-[rgba(240,135,24,0.08)] to-white rounded-[56px] flex flex-col items-center relative shadow-none px-0">
        {/* Countdown badge */}
        <div className="absolute left-1/2 -translate-x-1/2 -top-5 z-10">
          <span className="bg-[var(--brand-accent)] text-white text-sm font-bold px-6 py-1.5 rounded-full tracking-widest shadow-md select-none" style={{letterSpacing: '0.08em'}}>0D 10H 49M 06S</span>
        </div>

        {/* Main content */}
        <div className="w-full flex flex-col items-center pt-12 pb-8">
          <h1 className="text-[64px] font-bold text-[var(--brand-primary)] leading-[1.1] text-center mb-2">Mega Sale</h1>
          <div className="text-lg text-[var(--brand-primary)] text-center font-normal mb-2">
            Save up to 70% on unforgettable trips worldwide!{' '}
            <a href="#" className="text-[var(--brand-primary)] font-semibold hover:underline inline-flex items-center">View all deals <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg></a>
          </div>
        </div>

        {/* Search bar */}
        <div className="w-full flex justify-center">
          <div className="w-full max-w-[900px] bg-white rounded-[40px] shadow-[0_4px_24px_0_rgba(0,0,0,0.08)] flex items-center px-2 py-2 relative z-20">
            {/* Where to */}
            <div className="flex items-center flex-1 min-w-0 px-6 py-3">
              <svg className="w-6 h-6 text-[var(--brand-primary)] mr-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" strokeLinecap="round" strokeLinejoin="round" /></svg>
              <span className="text-[var(--brand-primary)] text-base font-medium whitespace-nowrap">Where to?</span>
            </div>
              <div className="h-8 w-px bg-[#eef2ff] mx-2" />
            {/* Anytime */}
            <div className="flex items-center flex-1 min-w-0 px-6 py-3">
              <svg className="w-6 h-6 text-[var(--brand-primary)] mr-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" strokeLinecap="round" strokeLinejoin="round" /></svg>
              <span className="text-[var(--brand-primary)] text-base font-medium whitespace-nowrap">Anytime</span>
            </div>
              <div className="h-8 w-px bg-[#eef2ff] mx-2" />
            {/* 2 Adults */}
            <div className="flex items-center flex-1 min-w-0 px-6 py-3">
              <svg className="w-6 h-6 text-[var(--brand-primary)] mr-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
              <span className="text-[var(--brand-primary)] text-base font-medium whitespace-nowrap">2 Adults</span>
            </div>
            {/* Search button */}
            <div className="flex items-center px-4">
              <button className="flex items-center bg-[var(--brand-primary)] hover:opacity-95 text-white font-semibold text-lg px-8 py-3 rounded-full shadow transition duration-200">
                <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" strokeLinecap="round" strokeLinejoin="round" /></svg>
                Search
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MegaSaleComponent;