import { Link } from 'react-router-dom';
import Layout from '../components/Layout';

const Dashboard = () => {
  return (
    <Layout>
        {/* Hero Section */}
        <section>
          <div className="mb-6 inline-flex items-center gap-2 border border-green-900/50 bg-green-900/20 text-green-400 text-xs font-bold px-3 py-1 rounded-full">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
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

          <div className="flex items-center gap-6 text-xs tracking-wider text-slate-500 uppercase font-bold mb-12">
            <div className="h-[1px] w-12 bg-slate-700"></div>
            Trusted by startups and enterprises for mission-critical infrastructure.
          </div>

          <div className="flex items-center gap-6">
            <button className="bg-teal-400 hover:bg-teal-300 text-slate-900 px-8 py-4 rounded font-bold transition text-sm tracking-wide">
              SECURE YOUR INFRASTRUCTURE
            </button>
            <button className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-4 rounded border border-slate-700 font-bold transition flex items-center gap-2 text-sm tracking-wide">
              VIEW TOOLS
            </button>
          </div>
        </section>

        {/* Support & Monitoring Categories */}
        <section>
          <h2 className="text-4xl font-extrabold mb-2">SUPPORT & MONITORING</h2>
          <h2 className="text-5xl font-extrabold text-teal-400 mb-12">CATEGORIES</h2>
          
          <div className="bg-[#111827] border border-slate-800 rounded-3xl overflow-hidden">
            <div className="grid grid-cols-12 border-b border-slate-800 text-xs font-bold text-slate-500 uppercase tracking-widest p-6">
              <div className="col-span-4">SERVICE STREAM</div>
              <div className="col-span-5">OPERATIONAL COVERAGE</div>
              <div className="col-span-3">TOOLING & STACK</div>
            </div>
            
            <div className="grid grid-cols-12 items-center p-6 border-b border-slate-800/50 hover:bg-slate-800/30 transition">
              <div className="col-span-4 flex items-center gap-4">
                <div className="bg-blue-900/30 p-3 rounded-lg border border-blue-800/50 text-blue-400">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
                </div>
                <span className="font-bold">IT INFRASTRUCTURE<br/>MONITORING</span>
              </div>
              <div className="col-span-5 text-slate-400 text-sm">
                24x7 server uptime checks, CPU/memory alerts, disk usage, network monitoring.
              </div>
              <div className="col-span-3 flex flex-wrap gap-2">
                <span className="text-[10px] font-bold border border-green-900 bg-green-900/20 text-green-500 px-2 py-1 rounded">PROMETHEUS</span>
                <span className="text-[10px] font-bold border border-green-900 bg-green-900/20 text-green-500 px-2 py-1 rounded">GRAFANA</span>
                <span className="text-[10px] font-bold border border-green-900 bg-green-900/20 text-green-500 px-2 py-1 rounded">ZABBIX</span>
              </div>
            </div>

            <div className="grid grid-cols-12 items-center p-6 border-b border-slate-800/50 hover:bg-slate-800/30 transition">
              <div className="col-span-4 flex items-center gap-4">
                <div className="bg-blue-900/30 p-3 rounded-lg border border-blue-800/50 text-blue-400">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
                </div>
                <span className="font-bold">APPLICATION &<br/>WEBSITE MONITORING</span>
              </div>
              <div className="col-span-5 text-slate-400 text-sm">
                API uptime, response time alerts, user transaction monitoring.
              </div>
              <div className="col-span-3 flex flex-wrap gap-2">
                <span className="text-[10px] font-bold border border-green-900 bg-green-900/20 text-green-500 px-2 py-1 rounded">PINGDOM</span>
                <span className="text-[10px] font-bold border border-green-900 bg-green-900/20 text-green-500 px-2 py-1 rounded">NEW RELIC</span>
                <span className="text-[10px] font-bold border border-green-900 bg-green-900/20 text-green-500 px-2 py-1 rounded">DATADOG</span>
              </div>
            </div>

            <div className="grid grid-cols-12 items-center p-6 hover:bg-slate-800/30 transition">
              <div className="col-span-4 flex items-center gap-4">
                <div className="bg-blue-900/30 p-3 rounded-lg border border-blue-800/50 text-blue-400">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/><path d="m13 14-2-2m0 0 2-2m-2 2h7"/></svg>
                </div>
                <span className="font-bold">CLOUD / DEVOPS<br/>SUPPORT</span>
              </div>
              <div className="col-span-5 text-slate-400 text-sm">
                AWS, Azure, GCP, Cost Optimization, Auto-scaling
              </div>
              <div className="col-span-3 flex flex-wrap gap-2">
                <span className="text-[10px] font-bold border border-green-900 bg-green-900/20 text-green-500 px-2 py-1 rounded">AWS</span>
                <span className="text-[10px] font-bold border border-green-900 bg-green-900/20 text-green-500 px-2 py-1 rounded">AZURE</span>
                <span className="text-[10px] font-bold border border-green-900 bg-green-900/20 text-green-500 px-2 py-1 rounded">GCP</span>
                <span className="text-[10px] font-bold border border-green-900 bg-green-900/20 text-green-500 px-2 py-1 rounded">IAC</span>
              </div>
            </div>
          </div>
        </section>

        {/* AI Advantage */}
        <section className="text-center pt-10">
          <div className="text-xs font-bold text-green-500 uppercase tracking-widest mb-4">INTELLIGENCE LAYER</div>
          <h2 className="text-5xl font-extrabold mb-16">THE MAXI VISION AI ADVANTAGE</h2>
          
          <div className="grid md:grid-cols-2 gap-8 text-left">
            <div className="bg-[#111827] border border-slate-800 rounded-3xl p-10 relative overflow-hidden group hover:border-blue-500/50 transition duration-500">
              <div className="bg-blue-600/20 p-4 rounded-2xl w-fit mb-8 text-blue-500">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M3 4h18v2l-7 8v6l-4 2v-8L3 6V4z"/></svg>
              </div>
              <h3 className="text-2xl font-bold mb-6">SMART ALERT AGGREGATION</h3>
              <p className="text-slate-400 leading-relaxed mb-8">
                "When a server goes down, it often sends hundreds of different alerts. This creates panic. Our AI tools group these into one single 'Root Cause' incident."
              </p>
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
                <p className="text-blue-400 font-bold italic text-center text-lg">"We turn 500 screams into one calm conversation."</p>
              </div>
            </div>

            <div className="bg-[#111827] border border-slate-800 rounded-3xl p-10 relative overflow-hidden group hover:border-green-500/50 transition duration-500">
              <div className="bg-green-600/20 p-4 rounded-2xl w-fit mb-8 text-green-500">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><path d="M11 8v3l2 2"/></svg>
              </div>
              <h3 className="text-2xl font-bold mb-6">AI-POWERED LOG ANALYSIS</h3>
              <p className="text-slate-400 leading-relaxed mb-8">
                "Reading thousands of lines of server logs is impossible for humans. Our AI engine scans them in seconds to find the 'needle in the haystack' that triggered an issue."
              </p>
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
                <p className="text-green-400 font-bold italic">"What used to take 4 hours of debugging now takes our AI 4 seconds."</p>
              </div>
            </div>
          </div>
        </section>

        {/* Trusted By / Stack */}
        <section className="text-center pb-20">
          <div className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-4">THE MAXI VISION STACK</div>
          <h2 className="text-5xl font-extrabold mb-4">TRUSTED BY INDUSTRY STANDARDS</h2>
          <p className="text-slate-500 text-sm font-bold tracking-widest uppercase mb-16">Reliability through world-class tooling</p>
          
          <div className="grid md:grid-cols-4 gap-8 text-left">
            <div>
              <div className="border-l-2 border-blue-500 pl-3 text-xs text-slate-400 font-bold tracking-widest mb-6">CLOUD INFRASTRUCTURE</div>
              <div className="space-y-4">
                <div className="bg-[#111827] border border-slate-800 p-4 rounded-xl flex items-center gap-4 font-bold text-sm">
                  <span className="text-[#FF9900]">AWS</span>
                </div>
                <div className="bg-[#111827] border border-slate-800 p-4 rounded-xl flex items-center gap-4 font-bold text-sm">
                  <span className="text-[#0078D4]">AZURE</span>
                </div>
                <div className="bg-[#111827] border border-slate-800 p-4 rounded-xl flex items-center gap-4 font-bold text-sm">
                  <span className="text-[#4285F4]">GCP</span>
                </div>
              </div>
            </div>

            <div>
              <div className="border-l-2 border-blue-500 pl-3 text-xs text-slate-400 font-bold tracking-widest mb-6">CONTAINERIZATION</div>
              <div className="space-y-4">
                <div className="bg-[#111827] border border-slate-800 p-4 rounded-xl flex items-center gap-4 font-bold text-sm">
                  <span className="text-[#326CE5]">KUBERNETES</span>
                </div>
                <div className="bg-[#111827] border border-slate-800 p-4 rounded-xl flex items-center gap-4 font-bold text-sm">
                  <span className="text-[#2496ED]">DOCKER</span>
                </div>
              </div>
            </div>

            <div>
              <div className="border-l-2 border-blue-500 pl-3 text-xs text-slate-400 font-bold tracking-widest mb-6">MONITORING & OBSERVABILITY</div>
              <div className="space-y-4">
                <div className="bg-[#111827] border border-slate-800 p-4 rounded-xl flex items-center gap-4 font-bold text-sm">
                  <span className="text-[#E6522C]">PROMETHEUS</span>
                </div>
                <div className="bg-[#111827] border border-slate-800 p-4 rounded-xl flex items-center gap-4 font-bold text-sm">
                  <span className="text-[#F46800]">GRAFANA</span>
                </div>
                <div className="bg-[#111827] border border-slate-800 p-4 rounded-xl flex items-center gap-4 font-bold text-sm">
                  <span className="text-[#632CA6]">DATADOG</span>
                </div>
              </div>
            </div>

            <div>
              <div className="border-l-2 border-blue-500 pl-3 text-xs text-slate-400 font-bold tracking-widest mb-6">AUTOMATION & IAC</div>
              <div className="space-y-4">
                <div className="bg-[#111827] border border-slate-800 p-4 rounded-xl flex items-center gap-4 font-bold text-sm">
                  <span className="text-[#844FBA]">TERRAFORM</span>
                </div>
                <div className="bg-[#111827] border border-slate-800 p-4 rounded-xl flex items-center gap-4 font-bold text-sm">
                  <span className="text-[#D24939]">JENKINS</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* Contact CTA */}
        <section className="bg-[#111827] border border-slate-800 rounded-3xl p-16 pb-20 mt-32">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-5xl md:text-6xl font-extrabold mb-4 leading-tight">
                TALK TO OUR<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-400">SRE TEAM</span><br />
                <span className="text-teal-400">TODAY</span>
              </h2>
              <p className="text-xl text-slate-400 leading-relaxed mb-12 max-w-lg">
                Whether you're looking to optimize cloud costs or need 24/7 infrastructure monitoring, we're ready to engineer your reliability roadmap.
              </p>
              
              <ul className="space-y-6 text-sm font-bold text-slate-300 uppercase tracking-widest">
                <li className="flex items-center gap-4">
                  <div className="bg-green-900/30 text-green-500 rounded-full p-1 border border-green-800/50">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  24x7 SRE COVERAGE AND GLOBAL SUPPORT
                </li>
                <li className="flex items-center gap-4">
                  <div className="bg-green-900/30 text-green-500 rounded-full p-1 border border-green-800/50">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  COST-EFFECTIVE ALTERNATIVE TO IN-HOUSE SRE
                </li>
                <li className="flex items-center gap-4">
                  <div className="bg-green-900/30 text-green-500 rounded-full p-1 border border-green-800/50">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  ONBOARDING COMPLETION WITHIN 3-5 DAYS
                </li>
                <li className="flex items-center gap-4">
                  <div className="bg-green-900/30 text-green-500 rounded-full p-1 border border-green-800/50">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  GUARANTEED SLAS WITH DETAILED REPORTING
                </li>
              </ul>
            </div>
            
            <div className="space-y-6">
              <a href="#" className="flex items-center gap-6 p-8 rounded-2xl border border-slate-800 bg-[#0b1120] hover:bg-slate-800/50 hover:border-slate-700 transition group">
                <div className="bg-blue-600/20 text-blue-400 p-4 rounded-xl group-hover:scale-110 transition-transform">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">DIRECT EMAIL</div>
                  <div className="text-xl font-bold">Connect With Email</div>
                </div>
              </a>
              <a href="#" className="flex items-center gap-6 p-8 rounded-2xl border border-slate-800 bg-[#0b1120] hover:bg-slate-800/50 hover:border-slate-700 transition group">
                <div className="bg-slate-700/50 text-slate-300 p-4 rounded-xl group-hover:scale-110 transition-transform">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </div>
                <div>
                  <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">PROFESSIONAL NETWORK</div>
                  <div className="text-xl font-bold">Connect on LinkedIn</div>
                </div>
              </a>
            </div>
          </div>
        </section>
    </Layout>
  );
};

export default Dashboard;
