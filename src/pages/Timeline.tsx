import React from 'react';
import { Link } from 'react-router-dom';

export default function Timeline() {
  return (
    <div className="bg-background text-on-surface min-h-screen">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl shadow-sm dark:shadow-none">
        <div className="flex justify-between items-center h-16 px-8 max-w-[1440px] mx-auto w-full relative">
          <div className="flex items-center gap-4">
            <Link to="/" className="text-xl font-bold tracking-tighter text-[#006067] dark:text-[#7ad5dd]">SI-CEKAT+</Link>
          </div>
          <div className="hidden md:flex items-center gap-8 font-manrope font-semibold text-sm tracking-tight">
            <Link className="text-slate-500 dark:text-slate-400 hover:text-[#007B83] transition-colors active:scale-95 transition-transform duration-150" to="/dashboard">Dashboard</Link>
            <Link className="text-slate-500 dark:text-slate-400 hover:text-[#007B83] transition-colors active:scale-95 transition-transform duration-150" to="/patient">Patient Status</Link>
            <Link className="text-[#007B83] border-b-2 border-[#007B83] pb-2 font-bold active:scale-95 transition-transform duration-150" to="/timeline">Timeline</Link>
            <Link className="text-slate-500 dark:text-slate-400 hover:text-[#007B83] transition-colors active:scale-95 transition-transform duration-150" to="/recovery">Alerts</Link>
          </div>
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-on-surface-variant hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full p-2 cursor-pointer transition-all duration-200 active:scale-95">notifications</span>
            <span className="material-symbols-outlined text-on-surface-variant hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full p-2 cursor-pointer transition-all duration-200 active:scale-95">settings</span>
            <div className="w-8 h-8 rounded-full overflow-hidden bg-surface-container-high active:scale-95 transition-transform">
              <img alt="Medical Practitioner Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMgQsxEbpa-MgVb183UaaDc3cChPNj46fx8GOYIsIrtw2MKG0pz_W5wyhs-un_Qq7peev2aonWNrV9kTr4N-cLIw8QarU1S5_oQpaH68KkHMggwDZzd_w6HFLFDnUyhxE7H1EegJ11aQTNR6z58YrrQCaDDeG98cb21d4XrdVEbDrTmpCVnyl9838ic-oOpbfH5xQMwSBfs-DoIz_u8bxVaGmQW8lkkbZ8ydvMAgvL1IYZLFDB5VaVaZjN-5EScLCSPea3Q7-6j1U" />
            </div>
          </div>
          <div className="bg-slate-100 dark:bg-slate-800 h-[1px] w-full absolute bottom-0 left-0"></div>
        </div>
      </header>

      <div className="flex pt-16 min-h-screen">
        {/* Main Content */}
        <main className="flex-1 p-6 md:p-12 max-w-5xl mx-auto w-full">
          <header className="mb-12">
            <span className="text-tertiary font-semibold tracking-widest text-xs uppercase mb-2 block">Case #2024-0812</span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-on-surface tracking-tight leading-tight">Timeline Perjalanan Bedah</h1>
            <p className="text-on-surface-variant mt-4 text-lg max-w-2xl">Pelacakan real-time untuk setiap tahapan klinis prosedur bedah Patient Ny. Amanda S. yang dipantau melalui sistem Serene Sentinel.</p>
          </header>

          {/* The Vital Pulse (Hero Component) */}
          <section className="mb-12">
            <div className="relative overflow-hidden bg-surface-container-lowest rounded-xl p-8 shadow-[0_12px_40px_rgba(0,96,103,0.08)] group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-fixed-dim/10 to-transparent pointer-events-none"></div>
              <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7ad5dd] opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-[#007B83]"></span>
                    </span>
                    <span className="text-sm font-bold text-primary tracking-wide uppercase">System Live</span>
                  </div>
                  <h2 className="text-3xl font-bold text-on-surface">Proses Pemulihan</h2>
                  <p className="text-on-surface-variant mt-1">Surgical procedures have been successfully finalized.</p>
                </div>
                <div className="flex gap-4">
                  <div className="bg-surface-container-high rounded-full px-6 py-3 flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">timer</span>
                    <span className="font-bold text-on-surface">01:42:00</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Timeline Section */}
          <div className="space-y-6">
            {/* Stage 1 */}
            <div className="bg-surface-container-lowest p-6 md:p-8 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all hover:bg-white group">
              <div className="flex items-start gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-primary transition-colors group-hover:bg-primary-fixed">
                    <span className="material-symbols-outlined">medical_information</span>
                  </div>
                  <div className="w-0.5 h-12 bg-surface-container-high mt-2"></div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-on-surface">1. Persiapan Operasi</h3>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="bg-secondary-container text-on-secondary-container px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Selesai</span>
                    <span className="text-xs text-on-surface-variant font-medium">Standard Protocol v2.1</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-8 md:gap-12 pl-18 md:pl-0">
                <div className="text-center">
                  <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest mb-1">Jam Mulai</p>
                  <p className="text-lg font-bold text-on-surface">08:00</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest mb-1">Jam Selesai</p>
                  <p className="text-lg font-bold text-on-surface">08:30</p>
                </div>
              </div>
            </div>

            {/* Stage 2 */}
            <div className="bg-surface-container-lowest p-6 md:p-8 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all hover:bg-white group">
              <div className="flex items-start gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-primary transition-colors group-hover:bg-primary-fixed">
                    <span className="material-symbols-outlined">surgical</span>
                  </div>
                  <div className="w-0.5 h-12 bg-surface-container-high mt-2"></div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-on-surface">2. Operasi Dimulai</h3>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="bg-secondary-container text-on-secondary-container px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Selesai</span>
                    <span className="text-xs text-on-surface-variant font-medium">Anesthesia Administered</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-8 md:gap-12 pl-18 md:pl-0">
                <div className="text-center">
                  <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest mb-1">Jam Mulai</p>
                  <p className="text-lg font-bold text-on-surface">08:35</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest mb-1">Jam Selesai</p>
                  <p className="text-lg font-bold text-on-surface">09:15</p>
                </div>
              </div>
            </div>

            {/* Stage 3 */}
            <div className="bg-surface-container-lowest p-6 md:p-8 rounded-xl border-l-4 border-primary-container flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all hover:bg-white group shadow-sm">
              <div className="flex items-start gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-white transition-colors">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>child_care</span>
                  </div>
                  <div className="w-0.5 h-12 bg-surface-container-high mt-2"></div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-on-surface">3. Bayi Lahir</h3>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="bg-tertiary text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Berjalan</span>
                    <span className="text-xs text-on-surface-variant font-medium">Neonatal Assessment</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-8 md:gap-12 pl-18 md:pl-0">
                <div className="text-center">
                  <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest mb-1">Jam Mulai</p>
                  <p className="text-lg font-bold text-on-surface">09:20</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest mb-1">Jam Selesai</p>
                  <div className="flex items-center justify-center h-7">
                    <div className="flex space-x-1">
                      <div className="w-1.5 h-1.5 bg-tertiary rounded-full animate-bounce"></div>
                      <div className="w-1.5 h-1.5 bg-tertiary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      <div className="w-1.5 h-1.5 bg-tertiary rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stage 4 */}
            <div className="bg-surface-container-low p-6 md:p-8 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-6 opacity-60">
              <div className="flex items-start gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant">
                    <span className="material-symbols-outlined">task_alt</span>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-on-surface">4. Selesai Operasi</h3>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="bg-surface-container-highest text-on-surface-variant px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Menunggu</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-8 md:gap-12 pl-18 md:pl-0">
                <div className="text-center">
                  <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest mb-1">Jam Mulai</p>
                  <p className="text-lg font-bold text-on-surface-variant">--:--</p>
                </div>
                <div className="text-center">
                  <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest mb-1">Jam Selesai</p>
                  <p className="text-lg font-bold text-on-surface-variant">--:--</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contextual Information Card */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-surface-container-low p-6 rounded-xl border-l-2 border-primary-container/20">
              <h4 className="text-xs font-bold text-tertiary uppercase tracking-widest mb-3">Surgical Team</h4>
              <div className="flex -space-x-2">
                <img alt="Doctor 1" className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAvhAhuINO15RGS_qm6XmzXxgOBX73yHBVRRXFoBOo17SpEGNjxG-2vLCsmlcsjbtfs-jBaCew2UnWqlPJKKjcJ0uA-Rx73tOnJ5l8rqprxB23YDnyD5eYvu3CbewdnZ_aq4kZmEqGHaXPdES_i388BARFoPen0-PF_MtWck1SKZl4TgJbUHmvN1gx5PDoVfHczPwL_5KjDGvaMTEPiJ_siFTJxYfdaotE2bNniTWN-VFoiKw4k17GGU0K0F3q5V3z8m6ONOioOS8" />
                <img alt="Doctor 2" className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKwUKslbL6kqOftvDJouwkf-EhbsaQFMP3mT84Pvncsdb27C3XVlFTsnIOxufWdmeR65J97RbCMLS6X9miJExNTxLZ56hDLkq_f_BEY8AWyIOmJQQ1hKhLNbj3g10Pl4rsUHve-h_FlYRO2L7lihxFV4s2UnU9I9L8Fep8InouGsjdLtN6Vg1yYkIzcXXuaJMl-yzMOD-_GnDSGdHss2rrSnyGUP35QNZlfWvESRPNhDi8-X_hq5evWSeeyxI4dHKGjIFv8Id-qcQ" />
                <img alt="Doctor 3" className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC96GqvSWTGDTGMXaLiTMkSfbmB13VwMJUNOdWTiQK4d5foK9wSkxDWjpNfOFVbe1n0T4tjwXMuG8joKF5TLEc5uKXOXSMxxC4EjKN1bmh8lARUhnAUvgXvJ5j-r0aZBPQ7V5muizEb68y_pgVi4RqQDrVdOGVCxc0jB82PdBvgtlSlLmc-N4z5ZEatggo-ZOHl77vHtPxZBuQpqI3qq-f16oRTYGF-DzjteFl9wdG1Xk1GZGJYC7D_8weDidk2uXxmztC0sfjSuCw" />
                <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center text-[10px] font-bold border-2 border-white">+4</div>
              </div>
              <p className="text-sm text-on-surface-variant mt-4 font-medium">Lead: Dr. H. Wijaya, Sp.OG</p>
            </div>
            <div className="bg-surface-container-low p-6 rounded-xl border-l-2 border-primary-container/20">
              <h4 className="text-xs font-bold text-tertiary uppercase tracking-widest mb-3">Operating Room</h4>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">meeting_room</span>
                <span className="font-bold text-on-surface">Suite 04-A (Sterile)</span>
              </div>
              <p className="text-sm text-on-surface-variant mt-4 font-medium">Temp: 22°C | Humidity: 50%</p>
            </div>
          </div>
        </main>
      </div>

      {/* BottomNavBar (Mobile Only) */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-end px-4 pb-4 lg:hidden bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl rounded-t-3xl shadow-[0_-8px_30px_rgb(0,96,103,0.08)] border-t border-slate-100 dark:border-slate-800">
        <Link to="/patient" className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 p-2 hover:text-[#007B83] active:scale-90 transition-all duration-300">
          <span className="material-symbols-outlined">sensors</span>
          <span className="font-['Inter'] text-[10px] uppercase tracking-wider font-bold">Live</span>
        </Link>
        <Link to="/timeline" className="flex flex-col items-center justify-center bg-gradient-to-br from-[#006067] to-[#007B83] text-white rounded-full p-3 mb-2 scale-110 active:scale-90 transition-all duration-300">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>view_timeline</span>
          <span className="font-['Inter'] text-[10px] uppercase tracking-wider font-bold">Timeline</span>
        </Link>
        <Link to="/recovery" className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 p-2 hover:text-[#007B83] active:scale-90 transition-all duration-300">
          <span className="material-symbols-outlined">history</span>
          <span className="font-['Inter'] text-[10px] uppercase tracking-wider font-bold">Logs</span>
        </Link>
        <button className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 p-2 hover:text-[#007B83] active:scale-90 transition-all duration-300">
          <span className="material-symbols-outlined">account_circle</span>
          <span className="font-['Inter'] text-[10px] uppercase tracking-wider font-bold">Profile</span>
        </button>
      </nav>
    </div>
  );
}
