import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Signup = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/auth/signup', formData);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.msg || 'Signup failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="bg-slate-800 p-8 rounded-xl shadow-2xl w-full max-w-md text-white border border-slate-700">
        <h2 className="text-3xl font-bold mb-6 text-teal-400 text-center">Create Account</h2>
        {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-slate-300">Name</label>
            <input 
              type="text" 
              name="name"
              onChange={handleChange} 
              className="w-full p-3 rounded bg-slate-700 border border-slate-600 focus:outline-none focus:border-teal-500"
              required 
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-slate-300">Email</label>
            <input 
              type="email" 
              name="email"
              onChange={handleChange} 
              className="w-full p-3 rounded bg-slate-700 border border-slate-600 focus:outline-none focus:border-teal-500"
              required 
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-slate-300">Password</label>
            <input 
              type="password" 
              name="password"
              onChange={handleChange} 
              className="w-full p-3 rounded bg-slate-700 border border-slate-600 focus:outline-none focus:border-teal-500"
              required 
            />
          </div>
          <button 
            type="submit" 
            className="w-full bg-teal-500 hover:bg-teal-600 text-slate-900 font-bold py-3 px-4 rounded transition duration-200"
          >
            Sign Up
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-400">
          Already have an account? <Link to="/login" className="text-teal-400 hover:text-teal-300">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
