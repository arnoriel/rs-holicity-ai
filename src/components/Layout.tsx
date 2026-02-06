import React from 'react';
import { useHospital } from '../context/HospitalContext';
import { LogOut, User as UserIcon, Activity } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Layout({ children }: { children: React.ReactNode }) {
  const { currentUser, logout } = useHospital();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800">
      {/* Navbar dengan Glass effect */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
          
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg text-white shadow-lg shadow-blue-500/30">
              <Activity size={24} />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-900 leading-tight">RS Holicity</h1>
              <p className="text-[10px] text-slate-500 font-medium tracking-wide">SMART HOSPITAL SYSTEM</p>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-700">{currentUser?.name}</p>
                <p className="text-xs text-blue-600 font-medium capitalize bg-blue-50 px-2 py-0.5 rounded-full inline-block">
                  {currentUser?.role}
                </p>
              </div>
              <div className="h-10 w-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 border border-slate-200">
                <UserIcon size={20} />
              </div>
            </div>
            
            <button 
              onClick={handleLogout}
              className="group p-2 hover:bg-red-50 rounded-full transition-colors text-slate-400 hover:text-red-600"
              title="Logout"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </header>
      
      <main className="flex-1 py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        {children}
      </main>
    </div>
  );
}