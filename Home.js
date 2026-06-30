@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600&display=swap');

:root {
  --bg-dark:        #0A0F1E;
  --bg-card:        #111827;
  --bg-card-hover:  #1a2236;
  --bg-surface:     #151d2e;
  --primary:        #0EA5E9;
  --primary-light:  #38BDF8;
  --primary-glow:   rgba(14, 165, 233, 0.35);
  --accent:         #F59E0B;
  --accent-light:   #FCD34D;
  --success:        #10B981;
  --danger:         #EF4444;
  --text-primary:   #F1F5F9;
  --text-secondary: #94A3B8;
  --text-muted:     #475569;
  --border:         rgba(255,255,255,0.07);
  --border-glow:    rgba(14, 165, 233, 0.5);
  --radius-sm:      8px;
  --radius-md:      14px;
  --radius-lg:      22px;
  --shadow-card:    0 4px 24px rgba(0,0,0,0.5);
  --shadow-glow:    0 0 24px rgba(14, 165, 233, 0.4);
  --transition:     0.25s cubic-bezier(0.4, 0, 0.2, 1);
  --font-display:   'Poppins', sans-serif;
  --font-body:      'Inter', sans-serif;
}

*, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
html { scroll-behavior: smooth; }

body {
  font-family: var(--font-body);
  background: var(--bg-dark);
  color: var(--text-primary);
  min-height: 100vh;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

img { max-width: 100%; height: auto; display: block; }
a { text-decoration: none; color: inherit; }

::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: var(--bg-dark); }
::-webkit-scrollbar-thumb { background: var(--primary); border-radius: 10px; }
::-webkit-scrollbar-thumb:hover { background: var(--primary-light); }

h1, h2, h3, h4 {
  font-family: var(--font-display);
  font-weight: 700;
  letter-spacing: -0.02em;
}

/* BUTTONS */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px 28px;
  border-radius: var(--radius-md);
  font-family: var(--font-display);
  font-size: 0.95rem;
  font-weight: 600;
  border: none;
  cursor: pointer;
  transition: all var(--transition);
  letter-spacing: 0.01em;
  width: 100%;
}
.btn-primary {
  background: linear-gradient(135deg, var(--primary), var(--primary-light));
  color: #fff;
  box-shadow: 0 4px 20px var(--primary-glow);
}
.btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(14,165,233,0.5); }
.btn-primary:active { transform: translateY(0); }
.btn-ghost {
  background: rgba(255,255,255,0.06);
  color: var(--text-primary);
  border: 1px solid var(--border);
}
.btn-ghost:hover { background: rgba(255,255,255,0.1); border-color: rgba(255,255,255,0.15); transform: translateY(-1px); }
.btn-success {
  background: linear-gradient(135deg, var(--success), #34D399);
  color: #fff;
  box-shadow: 0 4px 16px rgba(16,185,129,0.3);
}
.btn-success:hover { transform: translateY(-2px); }
.btn-danger {
  background: transparent;
  color: var(--danger);
  border: 1px solid rgba(239,68,68,0.3);
}
.btn-danger:hover { background: rgba(239,68,68,0.1); border-color: var(--danger); }
.btn-sm { padding: 8px 16px; font-size: 0.8rem; border-radius: var(--radius-sm); width: auto; }

/* ANIMATIONS */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(24px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes slideIn {
  from { opacity: 0; transform: translateX(20px); }
  to   { opacity: 1; transform: translateX(0); }
}
@keyframes fadeOutUp { to { opacity: 0; transform: translateY(-8px); } }

.fade-up   { animation: fadeUp 0.5s ease both; }
.fade-up-1 { animation-delay: 0.08s; }
.fade-up-2 { animation-delay: 0.16s; }
.fade-up-3 { animation-delay: 0.24s; }
.fade-up-4 { animation-delay: 0.32s; }

/* CATEGORY COLORS */
.cat-web    { background: linear-gradient(135deg, #1e3a5f, #0f2044); }
.cat-data   { background: linear-gradient(135deg, #1e3f1e, #0f2d0f); }
.cat-design { background: linear-gradient(135deg, #3d1e5f, #200f44); }
.cat-biz    { background: linear-gradient(135deg, #3f2a0f, #2d1e0a); }
.cat-mkt    { background: linear-gradient(135deg, #3f1e1e, #2d0f0f); }
.cat-other  { background: linear-gradient(135deg, #1a2236, #111827); }

/* SPINNER */
.spinner-wrap { display: flex; justify-content: center; align-items: center; min-height: 200px; grid-column: 1/-1; }
.spinner { width: 44px; height: 44px; border: 3px solid var(--border); border-top-color: var(--primary); border-radius: 50%; animation: spin 0.8s linear infinite; }

/* EMPTY STATE */
.empty-state { text-align: center; padding: 80px 40px; grid-column: 1/-1; }
.empty-icon { font-size: 3.5rem; margin-bottom: 20px; opacity: 0.6; }
.empty-state h2 { font-size: 1.4rem; margin-bottom: 8px; }
.empty-state p { color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 24px; }

/* TOAST */
.toast-container { position: fixed; bottom: 28px; right: 28px; display: flex; flex-direction: column; gap: 10px; z-index: 9999; }
.toast {
  padding: 14px 20px;
  border-radius: var(--radius-md);
  font-size: 0.875rem;
  font-weight: 600;
  min-width: 260px;
  max-width: 360px;
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
  animation: slideIn 0.3s ease, fadeOutUp 0.4s 2.8s ease forwards;
  border: 1px solid transparent;
  box-shadow: 0 8px 32px rgba(0,0,0,0.4);
}
.toast.success { background: rgba(16,185,129,0.18); border-color: rgba(16,185,129,0.35); color: #6EE7B7; }
.toast.error   { background: rgba(239,68,68,0.18);  border-color: rgba(239,68,68,0.35);  color: #FCA5A5; }
.toast.info    { background: rgba(14,165,233,0.18); border-color: rgba(14,165,233,0.35); color: #7DD3FC; }
