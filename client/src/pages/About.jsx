import Layout from '../components/Layout';

const About = () => {
  return (
    <Layout>
      <section className="grid md:grid-cols-2 gap-12 items-start">
        <div>
          <div className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-4 border border-blue-900/50 bg-blue-900/20 px-3 py-1 rounded-full inline-block">CORPORATE DNA</div>
          <h2 className="text-4xl font-extrabold mb-8">MISSION OVERVIEW</h2>
          <div className="border-l-4 border-blue-500 pl-6 mb-12">
            <p className="text-xl text-slate-300 italic leading-relaxed">
              "Maxi Vision is a high-performance Site Reliability Engineering (SRE) and Web Development startup that bridges the gap between 'shipping code' and 'staying online.' We specialize in building and protecting digital infrastructure for scaling startups and established enterprises."
            </p>
          </div>
          <div className="bg-[#111827] border border-slate-800 rounded-2xl p-8">
            <h3 className="text-blue-500 text-sm font-bold uppercase tracking-wider mb-4">OUR CORE PHILOSOPHY</h3>
            <p className="text-slate-400 leading-relaxed">
              Site Reliability Engineering (SRE) is the foundation of everything we build. At its core, SRE is about using software to solve operational problems. We move away from reactive fixes and focus on:
            </p>
          </div>
        </div>
        <div className="bg-[#111827] border border-slate-800 rounded-3xl p-10 relative overflow-hidden">
          <div className="absolute top-10 right-10 opacity-5">
            <svg width="120" height="120" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/></svg>
          </div>
          <h3 className="text-xl font-bold mb-10 tracking-wide">SRE PILLARS</h3>
          <div className="space-y-10 relative z-10">
            <div className="flex gap-6">
              <div className="bg-blue-900/30 p-4 rounded-xl h-fit border border-blue-800/50 text-blue-400">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2 2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM5 10h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z"/></svg>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2">AUTOMATED OPERATIONS</h4>
                <p className="text-slate-400 text-sm leading-relaxed">"Eliminating manual 'toil' through intelligent scripts and self-healing systems."</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="bg-teal-900/30 p-4 rounded-xl h-fit border border-teal-800/50 text-teal-400">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2">SCALABLE ARCHITECTURE</h4>
                <p className="text-slate-400 text-sm leading-relaxed">"Ensuring your systems grow as fast as your user base without performance lag."</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="bg-green-900/30 p-4 rounded-xl h-fit border border-green-800/50 text-green-400">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2">MAXIMUM UPTIME</h4>
                <p className="text-slate-400 text-sm leading-relaxed">"Engineering reliability into the very fabric of your digital ecosystem."</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
