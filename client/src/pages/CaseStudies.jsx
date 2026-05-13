import Layout from '../components/Layout';

const CaseStudies = () => {
  return (
    <Layout>
      <section>
        <div className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-2">OPERATIONAL SUCCESS</div>
        <h2 className="text-6xl font-extrabold mb-12">WORK</h2>

        <div className="grid md:grid-cols-2 bg-[#111827] border border-slate-800 rounded-3xl overflow-hidden">
          <div className="p-12 border-r border-slate-800 relative">
            <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:16px_16px] opacity-10"></div>
            <div className="relative z-10">
              <div className="inline-block border border-blue-900 bg-blue-900/30 text-blue-400 text-xs font-bold px-3 py-1 rounded-full mb-12">
                INFRASTRUCTURE CLUSTER
              </div>
              
              <h4 className="text-red-500 text-xs font-bold tracking-widest mb-4">BEFORE SRE</h4>
              <div className="border border-red-900/30 bg-red-900/10 p-6 rounded-2xl mb-8">
                <p className="text-white font-bold leading-relaxed">"System instability caused 450+ alerts during peak hours."</p>
              </div>

              <div className="flex justify-center mb-8">
                <div className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center text-slate-500">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>
                </div>
              </div>

              <h4 className="text-green-500 text-xs font-bold tracking-widest mb-4">AFTER MAXI VISION</h4>
              <div className="border border-green-900/30 bg-green-900/10 p-6 rounded-2xl">
                <p className="text-white font-bold italic leading-relaxed">"Intelligent noise reduction. Zero engineer burnout."</p>
              </div>
            </div>
          </div>

          <div className="p-12">
            <h4 className="text-blue-500 text-xs font-bold tracking-widest mb-4">FEATURED CASE STUDY</h4>
            <h3 className="text-4xl font-extrabold mb-10">PANIC-FREE MANAGEMENT</h3>
            
            <div className="grid grid-cols-2 gap-8 mb-12">
              <div>
                <h5 className="text-slate-500 text-xs font-bold mb-4">THE CHALLENGE</h5>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Frequent alert storms during deployment windows led to critical downtime and customer dissatisfaction.
                </p>
              </div>
              <div>
                <h5 className="text-slate-500 text-xs font-bold mb-4">THE STRATEGIC WIN</h5>
                <p className="text-green-400 font-bold italic text-xl">
                  "EFFICIENCY THROUGH NOISE REDUCTION."
                </p>
              </div>
            </div>

            <h5 className="text-slate-500 text-xs font-bold mb-6">OUTCOME METRICS</h5>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-center">
                <p className="text-[10px] text-slate-500 font-bold mb-2">MTTR REDUCTION</p>
                <p className="text-2xl text-green-400 font-bold">↓85%</p>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-center">
                <p className="text-[10px] text-slate-500 font-bold mb-2">ALERT VOLUME</p>
                <p className="text-2xl text-green-400 font-bold">↓99%</p>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl text-center">
                <p className="text-[10px] text-slate-500 font-bold mb-2">CUSTOMER IMPACT</p>
                <p className="text-2xl text-blue-400 font-bold">ZERO</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default CaseStudies;
