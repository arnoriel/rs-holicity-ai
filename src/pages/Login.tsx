import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useHospital } from '../context/HospitalContext';
import { Activity, Lock, Mail } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useHospital();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = login(email, password);
    
    if (success) {
      // Kita ambil langsung item 'currentUser' yang BARU SAJA diset oleh fungsi login di Context
      const storedUser = localStorage.getItem('currentUser'); 
      const user = storedUser ? JSON.parse(storedUser) : null;
      
      if (user?.role === 'admin') navigate('/admin-dashboard');
      else if (user?.role === 'doctor') navigate('/doctor-dashboard');
      else navigate('/dashboard');
    } else {
      setError('Email atau password salah!');
    }
};

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-white/50">
        <div className="text-center mb-8">
          <div className="bg-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white shadow-lg shadow-blue-200">
            <Activity size={32} />
          </div>
          <h2 className="text-2xl font-bold text-gray-800">Selamat Datang</h2>
          <p className="text-gray-500">Masuk ke AI Hospital System</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-4 text-center border border-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Mail className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full pl-10 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-3 text-gray-400" size={20} />
            <input
              type="password"
              placeholder="Password"
              className="w-full pl-10 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200">
            Masuk Sekarang
          </button>
        </form>

        <p className="text-center mt-6 text-gray-600">
          Belum punya akun?{' '}
          <Link to="/register" className="text-blue-600 font-bold hover:underline">
            Daftar sebagai Pasien
          </Link>
        </p>

        <div className="mt-8 pt-6 border-t text-xs text-gray-400 text-center">
          <p>Demo Credentials:</p>
          <p>Admin: admin@hospital.com / 123</p>
          <p>Doctor: strange@hospital.com / 123</p>
        </div>
      </div>
    </div>
  );
}