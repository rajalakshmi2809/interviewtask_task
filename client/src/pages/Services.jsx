import Layout from '../components/Layout';

const Services = () => {
  return (
    <Layout>
      <section>
        <div className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-4">OUR EXPERTISE</div>
        <h2 className="text-5xl font-extrabold mb-12">CORE OFFERINGS</h2>
        
        <div className="grid md:grid-cols-3 gap-8 text-left">
          {/* Service 1 */}
          <div className="bg-[#111827] border border-slate-800 rounded-3xl p-10 flex flex-col hover:border-slate-700 transition">
            <div className="bg-blue-900/30 p-4 rounded-2xl w-fit mb-8 border border-blue-800/50 text-blue-400">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
            </div>
            <h3 className="text-xl font-bold mb-6">SRE AS A SERVICE</h3>
            <p className="text-slate-400 leading-relaxed mb-8 text-sm flex-grow">
              Proactive incident management, 24/7 on-call response, and deep Root Cause Analysis to ensure maximum stability.
            </p>
            <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-auto group cursor-pointer">
              <span className="group-hover:text-blue-400 transition">KNOW MORE</span>
              <span className="group-hover:translate-x-1 transition">&rarr;</span>
            </div>
            <div className="mt-4 w-8 h-1 bg-blue-500/50 rounded-full"></div>
          </div>

          {/* Service 2 */}
          <div className="bg-[#111827] border border-slate-800 rounded-3xl p-10 flex flex-col hover:border-slate-700 transition">
            <div className="bg-green-900/30 p-4 rounded-2xl w-fit mb-8 border border-green-800/50 text-green-400">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            </div>
            <h3 className="text-xl font-bold mb-6">MONITORING & OBSERVABILITY</h3>
            <p className="text-slate-400 leading-relaxed mb-8 text-sm flex-grow">
              Building "single panes of glass" with real-time dashboards, distributed tracing, and intelligent logging.
            </p>
            <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-auto group cursor-pointer">
              <span className="group-hover:text-green-400 transition">KNOW MORE</span>
              <span className="group-hover:translate-x-1 transition">&rarr;</span>
            </div>
            <div className="mt-4 w-8 h-1 bg-green-500/50 rounded-full"></div>
          </div>

          {/* Service 3 */}
          <div className="bg-[#111827] border border-slate-800 rounded-3xl p-10 flex flex-col hover:border-slate-700 transition">
            <div className="bg-blue-900/30 p-4 rounded-2xl w-fit mb-8 border border-blue-800/50 text-blue-400">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
            </div>
            <h3 className="text-xl font-bold mb-6">DEVOPS AUTOMATION</h3>
            <p className="text-slate-400 leading-relaxed mb-8 text-sm flex-grow">
              Streamlining deployment cycles with high-performance CI/CD pipelines and Infrastructure as Code (IaC).
            </p>
            <div className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-auto group cursor-pointer">
              <span className="group-hover:text-blue-400 transition">KNOW MORE</span>
              <span className="group-hover:translate-x-1 transition">&rarr;</span>
            </div>
            <div className="mt-4 w-8 h-1 bg-blue-500/50 rounded-full"></div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
