import React, { useState } from 'react';

interface AuthScreenProps {
  onLogin: () => void;
}

// Simpanan pengguna dalam memori untuk simulasi
const initialUsers = [
    { name: 'Marcella Halim', email: 'marcella@gmail.com', password: 'password123' }
];

const AuthScreen: React.FC<AuthScreenProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  
  // State untuk database pengguna
  const [users, setUsers] = useState(initialUsers);

  // State untuk form
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      onLogin();
    } else {
      setError('Email atau kata sandi salah.');
    }
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    if (!name || !email || !password) {
        setError('Harap isi semua kolom.');
        return;
    }

    const userExists = users.find(u => u.email === email);
    if (userExists) {
      setError('Email sudah digunakan.');
    } else {
      setUsers([...users, { name, email, password }]);
      setSuccessMessage('Akun berhasil dibuat! Silakan masuk.');
      setIsLogin(true);
      // Bersihkan kolom untuk penggunaan berikutnya
      setName('');
      setEmail('');
      setPassword('');
    }
  };
  
  const switchMode = () => {
    setIsLogin(!isLogin);
    setError('');
    setSuccessMessage('');
    setName('');
    setEmail('');
    setPassword('');
  };

  return (
    <div className="flex flex-col items-center justify-center h-full bg-green-50 p-4">
      <div className="w-full max-w-sm p-8 bg-white rounded-3xl shadow-lg border-4 border-green-200">
        <div className="text-center mb-8">
          <div className="inline-block bg-green-500 text-white font-bold text-4xl py-3 px-6 rounded-lg">
            GROCEAL
          </div>
        </div>
        
        {isLogin ? (
          <>
            <h2 className="text-xl font-semibold text-gray-700 text-center">Selamat Datang Kembali,</h2>
            <h3 className="text-2xl font-bold text-gray-800 text-center mb-6">Masuk!</h3>
            <form onSubmit={handleLoginSubmit}>
              <button type="button" onClick={onLogin} className="w-full border border-gray-300 text-gray-700 font-bold py-3 rounded-lg mb-4 flex items-center justify-center hover:bg-gray-100 transition duration-300">
                <i className="fab fa-google text-red-500 mr-2"></i>Lanjutkan dengan Google
              </button>
              <div className="flex items-center my-4">
                <hr className="flex-grow border-t border-gray-300" />
                <span className="mx-4 text-gray-500 font-semibold">ATAU</span>
                <hr className="flex-grow border-t border-gray-300" />
              </div>
              {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}
              {successMessage && <p className="text-green-500 text-sm text-center mb-4">{successMessage}</p>}
              <div className="mb-4">
                <input 
                  type="email" 
                  placeholder="Alamat Email" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="mb-4">
                <input 
                  type="password" 
                  placeholder="Kata Sandi" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <div className="text-right mb-6">
                <a href="#" className="text-sm text-green-600 hover:underline">Lupa Kata Sandi?</a>
              </div>
              <button type="submit" className="w-full bg-green-500 text-white font-bold py-3 rounded-lg hover:bg-green-600 transition duration-300">
                Masuk
              </button>
            </form>
            <p className="text-center text-sm text-gray-500 mt-6">
              Belum punya akun? <button onClick={switchMode} className="text-green-600 font-semibold hover:underline">Daftar</button>
            </p>
          </>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-gray-800 text-center mb-2">Daftar</h2>
            <p className="text-center text-sm text-gray-500 mb-6">Buat akun baru Anda</p>
            <form onSubmit={handleSignupSubmit}>
                {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}
                <div className="mb-4">
                    <input 
                        type="text" 
                        placeholder="Nama Lengkap" 
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>
                <div className="mb-4">
                    <input 
                        type="email" 
                        placeholder="Alamat Email" 
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div className="mb-4">
                    <input 
                        type="password" 
                        placeholder="Kata Sandi" 
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button type="submit" className="w-full bg-green-500 text-white font-bold py-3 rounded-lg hover:bg-green-600 transition duration-300 mt-4">
                    Buat Akun
                </button>
            </form>
             <p className="text-center text-sm text-gray-500 mt-6">
              Sudah punya akun? <button onClick={switchMode} className="text-green-600 font-semibold hover:underline">Masuk</button>
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default AuthScreen;