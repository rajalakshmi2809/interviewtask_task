import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans">
      <nav className="flex justify-between items-center p-6 max-w-7xl mx-auto">
        <div className="text-2xl font-bold flex items-center gap-2">
          <span className="text-blue-500">M</span>
          <span className="text-teal-400">MaVi</span>
        </div>
        <div className="space-x-8 text-sm font-semibold text-slate-300">
          <Link to="/" className="hover:text-teal-400 transition">HOME</Link>
          <a href="#" className="hover:text-teal-400 transition">ABOUT</a>
          <a href="#" className="hover:text-teal-400 transition">SERVICES</a>
          <Link to="/login" className="bg-teal-400 hover:bg-teal-300 text-slate-900 px-6 py-2 rounded font-bold transition">LOGIN</Link>
          <Link to="/signup" className="border border-teal-400 text-teal-400 hover:bg-teal-400 hover:text-slate-900 px-6 py-2 rounded font-bold transition">SIGNUP</Link>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-20">
        <div className="mb-6 inline-flex items-center gap-2 border border-green-900 bg-green-900/30 text-green-400 text-xs font-bold px-3 py-1 rounded-full">
          <span className="w-2 h-2 rounded-full bg-green-400"></span>
          RELIABILITY PROTOCOLS ACTIVE
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-8">
          We help startups and businesses<br />
          achieve <span className="text-white">99.99%</span> <span className="text-teal-400">uptime with our SRE<br />
          managed services.</span>
        </h1>

        <p className="text-xl text-slate-400 max-w-3xl mb-12 leading-relaxed">
          Maxi Vision bridges the gap between <strong className="text-white">Web Development</strong> and <strong className="text-white">Site Reliability</strong>. We don't just build websites; we engineer high-performance platforms that are: <span className="text-blue-400 font-semibold">Ultra-Fast</span>, <span className="text-white font-semibold">Secure</span>, and <span className="text-green-400 font-semibold">Scalable</span>.
        </p>

        <div className="flex items-center gap-6">
          <Link to="/signup" className="bg-teal-400 hover:bg-teal-300 text-slate-900 px-8 py-4 rounded font-bold transition text-lg">
            SECURE YOUR INFRASTRUCTURE
          </Link>
          <Link to="/login" className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-4 rounded border border-slate-700 font-bold transition flex items-center gap-2 text-lg">
            VIEW DASHBOARD
          </Link>
        </div>
      </main>
    </div>
  );
};

export default Home;
