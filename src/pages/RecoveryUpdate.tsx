import React from 'react';
import { Link } from 'react-router-dom';

export default function RecoveryUpdate() {
  return (
    <div className="bg-background text-on-surface min-h-screen">
      {/* TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,96,103,0.08)] h-20 flex justify-between items-center px-8 max-w-full">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-2xl font-black text-teal-900 dark:text-teal-50 italic font-headline tracking-tight">SI-CEKAT+</Link>
          <nav className="hidden md:flex gap-6">
            <Link className="text-slate-500 dark:text-slate-400 font-medium font-headline tracking-tight hover:text-teal-600 dark:hover:text-teal-200 transition-colors" to="/dashboard">Dashboard</Link>
            <Link className="text-slate-500 dark:text-slate-400 font-medium font-headline tracking-tight hover:text-teal-600 dark:hover:text-teal-200 transition-colors" to="/patient">Patient Status</Link>
            <Link className="text-slate-500 dark:text-slate-400 font-medium font-headline tracking-tight hover:text-teal-600 dark:hover:text-teal-200 transition-colors" to="/timeline">Timeline</Link>
            <Link className="text-teal-700 dark:text-teal-300 font-bold border-b-2 border-teal-600 font-headline tracking-tight transition-colors" to="/recovery">Alerts</Link>
          </nav>
        </div>
        <div className="flex items-center gap-6">
          <span className="text-teal-800 dark:text-teal-400 font-headline tracking-tight font-medium">Patient ID: #88291</span>
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-slate-500 hover:text-teal-600 transition-colors cursor-pointer">notifications</span>
            <span className="material-symbols-outlined text-slate-500 hover:text-teal-600 transition-colors cursor-pointer">help</span>
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-surface-container-high">
              <img alt="User profile" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-3aF9H4zV4-EhRsRRZunD44WTtmCMLA8Rm68FCLmyXUCVJiAL_dPCG7IiAXQUSjQh_vGjyX4Y9WvnlPmId-olyL9Oq4KrX3I-ajabEFU1871bizt-yCLTMcL4i4S-5QUegdzjG5uZZjx-isE8BM4Y_c0HStPChhPG4LG1kuyq5qtuPBNBpq9U5gBE0BVAm8nDy9f_SSYHwt1v4Mh5xAo4KasEG2-08W99DzY8TkcrieYI8UNTS9rIj-9snk4qeiZWFTD1EVCaCi4" />
            </div>
          </div>
        </div>
      </header>

      <main className="pt-28 pb-20 px-4 md:px-12 max-w-5xl mx-auto">
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-primary-container text-on-primary-container px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Recovery Phase</span>
            <span className="text-sm font-medium text-on-surface-variant flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">schedule</span>
              Post-Op Day 1
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-on-surface tracking-tight leading-tight">Patient Recovery Update</h1>
          <p className="text-on-surface-variant mt-4 text-lg max-w-2xl">Detailed clinical observations and recovery milestones for Ny. Siti Aminah following the C-Section procedure.</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Latest Clinical Note */}
            <section className="bg-surface-container-lowest rounded-2xl p-8 shadow-sm border border-outline-variant/20 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-primary"></div>
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                  <img alt="Dr. Sarah Connor" className="w-12 h-12 rounded-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuACe44GRYjmZQQwkpO7VwWnHDFW4TuuSTVjw1k62iBP9WQ-WyEwmMSRbpqBDWH-MNXticPHdQPnpJcWv0WNQREjWqRvNrQ4JsyPo74ZTbWoKFX3Mpas7ELEOm0HbwVLudaurWfj9Ia-dhCHRaaM8Kb0KU0S0rodRlrgpfoWQRFvbLTO9lT7aYpPzGw7Vamp5IZg7vy2daEv0XtRIOKrJjgLWi5Q9NrxT4X1rBYsRmY_RQx72EyHfPerqMq7Npws5srgymQqFVW14KI" />
                  <div>
                    <h3 className="font-bold text-on-surface text-lg">Dr. Sarah Connor</h3>
                    <p className="text-xs text-on-surface-variant">Lead Obstetrician • 10:45 AM</p>
                  </div>
                </div>
                <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-xs font-bold">Clinical Note</span>
              </div>
              <div className="prose prose-teal max-w-none">
                <p className="text-on-surface-variant leading-relaxed">
                  Patient is recovering exceptionally well. Anesthesia is wearing off as expected with no signs of nausea. Pain is currently managed effectively with the prescribed protocol (rating 3/10). Incision site is clean, dry, and intact with no signs of excessive bleeding or swelling.
                </p>
                <p className="text-on-surface-variant leading-relaxed mt-4">
                  Uterine fundus is firm and at the umbilicus. Lochia is rubra and scant. Patient has successfully consumed clear liquids without issue. We will attempt assisted ambulation later this afternoon.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-outline-variant/20 flex gap-4">
                <button className="flex items-center gap-2 text-primary font-bold text-sm hover:bg-primary/5 px-4 py-2 rounded-lg transition-colors">
                  <span className="material-symbols-outlined text-lg">thumb_up</span>
                  Acknowledge
                </button>
                <button className="flex items-center gap-2 text-on-surface-variant font-bold text-sm hover:bg-surface-container-high px-4 py-2 rounded-lg transition-colors">
                  <span className="material-symbols-outlined text-lg">reply</span>
                  Reply to Doctor
                </button>
              </div>
            </section>

            {/* Recovery Milestones */}
            <section className="bg-surface-container-low rounded-2xl p-8">
              <h2 className="text-2xl font-bold text-on-surface mb-8">Recovery Milestones</h2>
              <div className="space-y-6">
                <div className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white z-10">
                      <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
                    </div>
                    <div className="w-0.5 h-full bg-primary mt-2"></div>
                  </div>
                  <div className="pb-6">
                    <h4 className="font-bold text-on-surface text-lg">Transferred to Recovery Room</h4>
                    <p className="text-sm text-on-surface-variant mt-1">Patient safely moved from OR. Vitals stabilized.</p>
                    <span className="text-xs text-primary font-bold mt-2 block">09:45 AM</span>
                  </div>
                </div>
                
                <div className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white z-10">
                      <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
                    </div>
                    <div className="w-0.5 h-full bg-primary mt-2"></div>
                  </div>
                  <div className="pb-6">
                    <h4 className="font-bold text-on-surface text-lg">First Skin-to-Skin Contact</h4>
                    <p className="text-sm text-on-surface-variant mt-1">Successful initiation of bonding and first latch attempt.</p>
                    <span className="text-xs text-primary font-bold mt-2 block">10:15 AM</span>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full border-2 border-primary bg-surface-container-lowest flex items-center justify-center text-primary z-10">
                      <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse"></span>
                    </div>
                    <div className="w-0.5 h-full bg-outline-variant/30 mt-2"></div>
                  </div>
                  <div className="pb-6">
                    <h4 className="font-bold text-on-surface text-lg">Clear Liquid Diet Initiated</h4>
                    <p className="text-sm text-on-surface-variant mt-1">Monitoring for tolerance. Ice chips and water provided.</p>
                    <span className="text-xs text-on-surface-variant font-bold mt-2 block">In Progress</span>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full border-2 border-outline-variant bg-surface-container-lowest flex items-center justify-center text-outline-variant z-10">
                      <span className="material-symbols-outlined text-sm">directions_walk</span>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-on-surface-variant text-lg">First Assisted Ambulation</h4>
                    <p className="text-sm text-on-surface-variant mt-1">Planned for later today to promote circulation.</p>
                    <span className="text-xs text-on-surface-variant font-bold mt-2 block">Scheduled: 04:00 PM</span>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <aside className="lg:col-span-1 space-y-6">
            {/* Quick Vitals Summary */}
            <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-outline-variant/20">
              <h3 className="font-bold text-on-surface mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">monitor_heart</span>
                Current Vitals
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-outline-variant/10">
                  <span className="text-sm text-on-surface-variant">Blood Pressure</span>
                  <span className="font-bold text-on-surface">118/75 <span className="text-xs font-normal text-on-surface-variant">mmHg</span></span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-outline-variant/10">
                  <span className="text-sm text-on-surface-variant">Heart Rate</span>
                  <span className="font-bold text-on-surface">72 <span className="text-xs font-normal text-on-surface-variant">bpm</span></span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-outline-variant/10">
                  <span className="text-sm text-on-surface-variant">Temperature</span>
                  <span className="font-bold text-on-surface">36.8 <span className="text-xs font-normal text-on-surface-variant">°C</span></span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-on-surface-variant">Pain Level</span>
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      <div className="w-2 h-6 bg-tertiary rounded-full"></div>
                      <div className="w-2 h-6 bg-tertiary rounded-full"></div>
                      <div className="w-2 h-6 bg-tertiary rounded-full"></div>
                      <div className="w-2 h-6 bg-surface-container-high rounded-full"></div>
                      <div className="w-2 h-6 bg-surface-container-high rounded-full"></div>
                    </div>
                    <span className="font-bold text-on-surface">3/10</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Baby Status */}
            <div className="bg-primary-container/20 rounded-2xl p-6 border border-primary-container/30">
              <h3 className="font-bold text-primary mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined">child_care</span>
                Baby Status
              </h3>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-sm">
                  <span className="material-symbols-outlined text-primary text-3xl">face</span>
                </div>
                <div>
                  <p className="font-bold text-on-surface text-lg">Healthy Baby Boy</p>
                  <p className="text-sm text-on-surface-variant">APGAR: 9/10</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div className="bg-white/60 p-2 rounded-lg">
                  <span className="block text-xs text-on-surface-variant mb-1">Weight</span>
                  <span className="font-bold text-on-surface">3.2 kg</span>
                </div>
                <div className="bg-white/60 p-2 rounded-lg">
                  <span className="block text-xs text-on-surface-variant mb-1">Length</span>
                  <span className="font-bold text-on-surface">50 cm</span>
                </div>
              </div>
            </div>

            {/* Action Required */}
            <div className="bg-error-container/20 rounded-2xl p-6 border border-error/20">
              <h3 className="font-bold text-error mb-2 flex items-center gap-2">
                <span className="material-symbols-outlined">assignment_late</span>
                Action Required
              </h3>
              <p className="text-sm text-on-surface-variant mb-4">Please review and sign the post-operative care consent form.</p>
              <button className="w-full bg-error text-white font-bold py-2 rounded-lg hover:bg-error/90 transition-colors text-sm">
                Review Document
              </button>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
