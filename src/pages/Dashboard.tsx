import React from 'react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div className="bg-background text-on-surface min-h-screen">
      {/* TopNavBar Shell */}
      <header className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm flex justify-between items-center px-6 py-3">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-xl font-bold tracking-tight text-teal-800 dark:text-teal-200">SI-CEKAT+</Link>
          <div className="hidden md:flex items-center bg-surface-container-high rounded-full px-4 py-1.5 w-96">
            <span className="material-symbols-outlined text-outline text-sm">search</span>
            <input className="bg-transparent border-none focus:ring-0 text-sm w-full font-body placeholder:text-outline outline-none" placeholder="Search patients by ID or name..." type="text" />
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors relative">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full"></span>
          </button>
          <button className="p-2 text-error hover:bg-error-container/20 rounded-full transition-colors">
            <span className="material-symbols-outlined">emergency</span>
          </button>
          <div className="flex items-center gap-2 pl-2 border-l border-outline-variant/30">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-semibold text-on-surface">Dr. Sarah Connor</p>
              <p className="text-[10px] text-on-surface-variant">Surgery Ward A</p>
            </div>
            <span className="material-symbols-outlined text-teal-700 text-3xl">account_circle</span>
          </div>
        </div>
      </header>

      {/* SideNavBar Shell */}
      <nav className="h-full w-64 fixed left-0 top-0 pt-20 bg-slate-50 flex flex-col p-4 gap-2 border-r-0">
        <div className="mb-6 px-4">
          <p className="text-xs font-bold text-teal-700 uppercase tracking-widest">Surgery Ward A</p>
          <p className="text-lg font-black text-teal-700">Clinical Staff</p>
        </div>
        <Link className="flex items-center gap-3 bg-white text-teal-700 rounded-full px-4 py-3 shadow-sm transition-all translate-x-1 duration-200" to="/dashboard">
          <span className="material-symbols-outlined">dashboard</span>
          <span className="font-semibold">Dashboard</span>
        </Link>
        <Link className="flex items-center gap-3 text-slate-600 px-4 py-3 hover:text-teal-600 hover:bg-teal-50 rounded-full transition-all" to="/patient">
          <span className="material-symbols-outlined">monitor_heart</span>
          <span>Patient Monitoring</span>
        </Link>
        <Link className="flex items-center gap-3 text-slate-600 px-4 py-3 hover:text-teal-600 hover:bg-teal-50 rounded-full transition-all" to="/timeline">
          <span className="material-symbols-outlined">timeline</span>
          <span>Timeline Control</span>
        </Link>
        <Link className="flex items-center gap-3 text-slate-600 px-4 py-3 hover:text-teal-600 hover:bg-teal-50 rounded-full transition-all" to="/patient">
          <span className="material-symbols-outlined">edit_note</span>
          <span>Vital Signs</span>
        </Link>
        <Link className="flex items-center gap-3 text-slate-600 px-4 py-3 hover:text-teal-600 hover:bg-teal-50 rounded-full transition-all" to="/recovery">
          <span className="material-symbols-outlined">warning</span>
          <span>Alerts</span>
        </Link>
        <div className="mt-auto pt-6 border-t border-outline-variant/10 flex flex-col gap-2">
          <button className="bg-primary text-white py-3 px-4 rounded-full font-semibold flex items-center justify-center gap-2 hover:opacity-90 shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined">add</span>
            <span>Add New Patient</span>
          </button>
          <a className="flex items-center gap-3 text-slate-600 px-4 py-3 hover:text-teal-600 transition-all" href="#">
            <span className="material-symbols-outlined">settings</span>
            <span>Settings</span>
          </a>
          <a className="flex items-center gap-3 text-slate-600 px-4 py-3 hover:text-teal-600 transition-all" href="#">
            <span className="material-symbols-outlined">help</span>
            <span>Support</span>
          </a>
        </div>
      </nav>

      {/* Main Content Canvas */}
      <main className="pl-64 pt-20 min-h-screen">
        <div className="p-8 grid grid-cols-12 gap-8">
          {/* Dashboard Header Section */}
          <div className="col-span-12 flex justify-between items-end mb-4">
            <div>
              <h2 className="text-3xl font-extrabold text-on-surface tracking-tight">Active Patients</h2>
              <p className="text-on-surface-variant font-medium">Real-time C-section monitoring portal</p>
            </div>
            <div className="flex gap-3">
              <div className="bg-surface-container-low px-4 py-2 rounded-xl flex items-center gap-2">
                <span className="w-3 h-3 bg-primary rounded-full animate-pulse"></span>
                <span className="text-xs font-bold text-primary">LIVE MONITORING</span>
              </div>
            </div>
          </div>

          {/* Main Patient Grid (Bento Style) */}
          <div className="col-span-12 lg:col-span-8 space-y-6">
            {/* Patient Card 1: Ny. Siti Aminah */}
            <div className="bg-surface-container-lowest rounded-xl p-6 border-none shadow-sm hover:shadow-md transition-all group">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-secondary-container flex items-center justify-center">
                    <span className="material-symbols-outlined text-secondary text-2xl">female</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-on-surface">Ny. Siti Aminah</h3>
                    <p className="text-xs text-on-surface-variant font-semibold tracking-wider">ID: #CS-2901 • ROOM 302</p>
                  </div>
                </div>
                <div className="bg-tertiary-container text-on-tertiary-container px-4 py-1 rounded-full text-xs font-bold flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">clinical_notes</span>
                  Operasi Dimulai
                </div>
              </div>

              {/* Vitals Entry Section */}
              <div className="grid grid-cols-3 gap-4 mb-8 bg-surface-container-low p-4 rounded-xl">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-on-surface-variant uppercase pl-1">Heart Rate (BPM)</label>
                  <div className="flex items-center bg-white rounded-lg px-3 py-2 border border-transparent focus-within:border-primary transition-all">
                    <span className="material-symbols-outlined text-primary text-sm mr-2">favorite</span>
                    <input className="bg-transparent border-none p-0 w-full text-sm font-bold focus:ring-0 outline-none" type="text" defaultValue="88" />
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-on-surface-variant uppercase pl-1">Blood Pressure</label>
                  <div className="flex items-center bg-white rounded-lg px-3 py-2 border border-transparent focus-within:border-primary transition-all">
                    <span className="material-symbols-outlined text-primary text-sm mr-2">speed</span>
                    <input className="bg-transparent border-none p-0 w-full text-sm font-bold focus:ring-0 outline-none" type="text" defaultValue="120/80" />
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-on-surface-variant uppercase pl-1">SPO2 (%)</label>
                  <div className="flex items-center bg-white rounded-lg px-3 py-2 border border-transparent focus-within:border-primary transition-all">
                    <span className="material-symbols-outlined text-primary text-sm mr-2">air</span>
                    <input className="bg-transparent border-none p-0 w-full text-sm font-bold focus:ring-0 outline-none" type="text" defaultValue="98" />
                  </div>
                </div>
              </div>

              {/* Quick Status Updates */}
              <div className="flex flex-col gap-2">
                <p className="text-xs font-bold text-on-surface-variant pl-1">Update Surgery Stage</p>
                <div className="flex items-center gap-2 overflow-x-auto pb-2">
                  <button className="px-4 py-2 rounded-full text-xs font-bold border border-outline-variant text-outline bg-transparent hover:bg-surface-container transition-all whitespace-nowrap">Persiapan</button>
                  <button className="px-4 py-2 rounded-full text-xs font-bold bg-primary text-white shadow-sm whitespace-nowrap">Operasi Dimulai</button>
                  <button className="px-4 py-2 rounded-full text-xs font-bold border border-outline-variant text-outline bg-transparent hover:bg-surface-container transition-all whitespace-nowrap">Bayi Lahir</button>
                  <button className="px-4 py-2 rounded-full text-xs font-bold border border-outline-variant text-outline bg-transparent hover:bg-surface-container transition-all whitespace-nowrap">Selesai Operasi</button>
                </div>
              </div>
            </div>

            {/* Patient Card 2: Ny. Anindita Putri */}
            <div className="bg-surface-container-lowest rounded-xl p-6 border-none shadow-sm hover:shadow-md transition-all">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-secondary-container/50 flex items-center justify-center">
                    <span className="material-symbols-outlined text-secondary text-2xl">female</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-on-surface">Ny. Anindita Putri</h3>
                    <p className="text-xs text-on-surface-variant font-semibold tracking-wider">ID: #CS-2905 • ROOM 304</p>
                  </div>
                </div>
                <div className="bg-surface-container-high text-on-surface-variant px-4 py-1 rounded-full text-xs font-bold flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">history</span>
                  Persiapan
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-8 bg-surface-container-low p-4 rounded-xl">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-on-surface-variant uppercase pl-1">Heart Rate (BPM)</label>
                  <div className="flex items-center bg-white rounded-lg px-3 py-2 border border-transparent focus-within:border-primary transition-all">
                    <span className="material-symbols-outlined text-primary text-sm mr-2">favorite</span>
                    <input className="bg-transparent border-none p-0 w-full text-sm font-bold focus:ring-0 outline-none" placeholder="--" type="text" />
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-on-surface-variant uppercase pl-1">Blood Pressure</label>
                  <div className="flex items-center bg-white rounded-lg px-3 py-2 border border-transparent focus-within:border-primary transition-all">
                    <span className="material-symbols-outlined text-primary text-sm mr-2">speed</span>
                    <input className="bg-transparent border-none p-0 w-full text-sm font-bold focus:ring-0 outline-none" placeholder="--" type="text" />
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold text-on-surface-variant uppercase pl-1">SPO2 (%)</label>
                  <div className="flex items-center bg-white rounded-lg px-3 py-2 border border-transparent focus-within:border-primary transition-all">
                    <span className="material-symbols-outlined text-primary text-sm mr-2">air</span>
                    <input className="bg-transparent border-none p-0 w-full text-sm font-bold focus:ring-0 outline-none" placeholder="--" type="text" />
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <p className="text-xs font-bold text-on-surface-variant pl-1">Update Surgery Stage</p>
                <div className="flex items-center gap-2 overflow-x-auto pb-2">
                  <button className="px-4 py-2 rounded-full text-xs font-bold bg-primary text-white shadow-sm whitespace-nowrap">Persiapan</button>
                  <button className="px-4 py-2 rounded-full text-xs font-bold border border-outline-variant text-outline bg-transparent hover:bg-surface-container transition-all whitespace-nowrap">Operasi Dimulai</button>
                  <button className="px-4 py-2 rounded-full text-xs font-bold border border-outline-variant text-outline bg-transparent hover:bg-surface-container transition-all whitespace-nowrap">Bayi Lahir</button>
                  <button className="px-4 py-2 rounded-full text-xs font-bold border border-outline-variant text-outline bg-transparent hover:bg-surface-container transition-all whitespace-nowrap">Selesai Operasi</button>
                </div>
              </div>
            </div>
          </div>

          {/* Alert Center Sidebar Section */}
          <div className="col-span-12 lg:col-span-4 space-y-6">
            {/* Vital Pulse Component (Custom) */}
            <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm border-none relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary-fixed-dim/20 to-transparent pointer-events-none"></div>
              <div className="relative z-10">
                <h3 className="text-xs font-black text-primary uppercase tracking-[0.2em] mb-2">Live Status</h3>
                <p className="text-4xl font-extrabold text-teal-900 tracking-tighter leading-none mb-1">Optimal</p>
                <p className="text-xs font-semibold text-on-surface-variant">System connected to all monitors</p>
                <div className="mt-4 flex items-center gap-2">
                  <div className="w-full h-1.5 bg-surface-container-high rounded-full overflow-hidden">
                    <div className="bg-primary h-full w-[92%] rounded-full"></div>
                  </div>
                  <span className="text-[10px] font-bold text-primary">92%</span>
                </div>
              </div>
            </div>

            {/* Alert Center */}
            <div className="bg-surface-container-low rounded-xl p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-on-surface">Alert Center</h3>
                <span className="bg-error text-white text-[10px] font-black px-2 py-0.5 rounded-full">2 NEW</span>
              </div>

              <div className="space-y-4">
                {/* Critical Alert */}
                <div className="bg-white p-4 rounded-xl border-l-4 border-error shadow-sm">
                  <div className="flex gap-3">
                    <div className="text-error mt-0.5">
                      <span className="material-symbols-outlined">warning</span>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-on-surface">Ny. Siti Aminah</p>
                      <p className="text-xs text-error font-semibold">Tachycardia Warning: HR 142</p>
                      <p className="text-[10px] text-on-surface-variant mt-2">Just Now • Room 302</p>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <button className="flex-1 py-1.5 rounded-lg bg-error text-white text-xs font-bold">Acknowledge</button>
                    <button className="flex-1 py-1.5 rounded-lg bg-surface-container-high text-on-surface-variant text-xs font-bold">Details</button>
                  </div>
                </div>

                {/* Info Alert */}
                <div className="bg-white p-4 rounded-xl border-l-4 border-primary shadow-sm">
                  <div className="flex gap-3">
                    <div className="text-primary mt-0.5">
                      <span className="material-symbols-outlined">info</span>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-on-surface">Ny. Anindita Putri</p>
                      <p className="text-xs text-on-surface-variant">Pre-op labs ready for review</p>
                      <p className="text-[10px] text-on-surface-variant mt-2">12 min ago • Room 304</p>
                    </div>
                  </div>
                </div>

                {/* Minimalist Alert */}
                <div className="bg-surface-container-high/40 p-4 rounded-xl border-l-4 border-outline-variant">
                  <div className="flex gap-3">
                    <div className="text-outline mt-0.5">
                      <span className="material-symbols-outlined">check_circle</span>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-on-surface-variant">Staff Rotation: Dr. Sarah Connor</p>
                      <p className="text-[10px] text-on-surface-variant">Shift check-in successful</p>
                    </div>
                  </div>
                </div>
              </div>

              <button className="w-full mt-6 text-primary text-xs font-bold py-2 hover:bg-primary/5 rounded-lg transition-colors uppercase tracking-widest">View All Notifications</button>
            </div>

            {/* Surgery Summary Card */}
            <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm">
              <h3 className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-4">Daily Statistics</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-surface-container-low p-4 rounded-xl">
                  <p className="text-[10px] font-bold text-on-surface-variant">COMPLETED</p>
                  <p className="text-2xl font-black text-primary">12</p>
                </div>
                <div className="bg-surface-container-low p-4 rounded-xl">
                  <p className="text-[10px] font-bold text-on-surface-variant">PENDING</p>
                  <p className="text-2xl font-black text-tertiary">04</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Contextual FAB */}
      <div className="fixed bottom-8 right-8 z-40">
        <button className="w-14 h-14 bg-primary text-white rounded-2xl shadow-xl shadow-primary/30 flex items-center justify-center hover:scale-105 transition-transform active:scale-95">
          <span className="material-symbols-outlined text-3xl">add_box</span>
        </button>
      </div>

      {/* Mobile Navigation (Bottom Bar) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md px-6 py-3 flex justify-between items-center z-50">
        <Link to="/dashboard" className="flex flex-col items-center gap-1 text-primary">
          <span className="material-symbols-outlined">dashboard</span>
          <span className="text-[10px] font-bold">Home</span>
        </Link>
        <Link to="/patient" className="flex flex-col items-center gap-1 text-slate-500">
          <span className="material-symbols-outlined">monitor_heart</span>
          <span className="text-[10px] font-bold">Monitor</span>
        </Link>
        <Link to="/recovery" className="flex flex-col items-center gap-1 text-slate-500">
          <span className="material-symbols-outlined">warning</span>
          <span className="text-[10px] font-bold">Alerts</span>
        </Link>
        <button className="flex flex-col items-center gap-1 text-slate-500">
          <span className="material-symbols-outlined">account_circle</span>
          <span className="text-[10px] font-bold">Profile</span>
        </button>
      </div>
    </div>
  );
}
