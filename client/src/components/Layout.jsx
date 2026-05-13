import { Link, useNavigate } from 'react-router-dom';

const Layout = ({ children }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#0b1120] text-white font-sans selection:bg-teal-500/30">
      <nav className="flex justify-between items-center p-6 max-w-7xl mx-auto border-b border-slate-800/50 sticky top-0 bg-[#0b1120]/90 backdrop-blur z-50">
        <div className="text-2xl font-bold flex items-center gap-2">
          <span className="text-blue-500">M</span>
          <span className="text-teal-400">MaVi</span>
        </div>
        <div className="space-x-8 text-sm font-semibold text-slate-300 flex items-center">
          <Link to="/dashboard" className="hover:text-teal-400 transition">HOME</Link>
          <Link to="/about" className="hover:text-teal-400 transition">ABOUT</Link>
          <Link to="/services" className="hover:text-teal-400 transition">SERVICES</Link>
          <Link to="/case-studies" className="hover:text-teal-400 transition">CASE STUDIES</Link>
          <button onClick={handleLogout} className="bg-teal-400 hover:bg-teal-300 text-slate-900 px-6 py-2 rounded font-bold transition">LOGOUT</button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-20 space-y-32">
        {children}
      </main>

      <footer className="bg-black pt-20 pb-10 border-t border-slate-900 mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1">
              <div className="text-3xl font-bold flex items-center gap-2 mb-6">
                <span className="text-blue-500">M</span>
                <span className="text-teal-400">MaVi</span>
              </div>
              <p className="text-slate-400 text-sm font-bold uppercase tracking-wider leading-relaxed">
                ENGINEERING HIGH-PERFORMANCE, ULTRA-RELIABLE INFRASTRUCTURE FOR MODERN ENTERPRISES.
              </p>
            </div>
            
            <div>
              <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-6">EXPLORE</h4>
              <ul className="space-y-4 text-sm font-bold text-slate-400">
                <li><Link to="/dashboard" className="hover:text-teal-400 transition">HOME</Link></li>
                <li><Link to="/about" className="hover:text-teal-400 transition">ABOUT US</Link></li>
                <li><Link to="/services" className="hover:text-teal-400 transition">OUR SERVICES</Link></li>
                <li><Link to="/case-studies" className="hover:text-teal-400 transition">CASE STUDIES</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-6">CONTACT</h4>
              <ul className="space-y-4 text-sm font-bold text-slate-400">
                <li><a href="#" className="hover:text-teal-400 transition">CONTACT US</a></li>
                <li><a href="#" className="hover:text-teal-400 transition">SUPPORT</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white text-xs font-bold uppercase tracking-widest mb-6">CONNECT</h4>
              <div className="flex gap-4">
                <a href="#" className="bg-[#111827] border border-slate-800 p-3 rounded-xl hover:bg-slate-800 transition text-slate-400 hover:text-white">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
                <a href="#" className="bg-[#111827] border border-slate-800 p-3 rounded-xl hover:bg-slate-800 transition text-slate-400 hover:text-white">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
                </a>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-slate-400 text-[10px] font-bold uppercase tracking-widest flex items-center gap-6">
              <span className="text-white tracking-[0.2em]">ENGINEERED FOR RELIABILITY. BUILT FOR SCALE.</span>
            </div>
            <div className="text-slate-500 text-[10px] font-bold uppercase tracking-widest flex items-center gap-6">
              <span>© 2026 MAVI SOLUTION PVT. LTD. ALL RIGHTS RESERVED.</span>
              <div className="flex items-center gap-4 border-l border-slate-700 pl-6">
                <a href="#" className="hover:text-white transition">PRIVACY POLICY</a>
                <a href="#" className="hover:text-white transition">TERMS AND CONDITIONS</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
