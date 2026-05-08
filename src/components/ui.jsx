// TopAppBar — shared header component
export function TopBar({ title, showBack = false, date = null }) {
  return (
    <header className="fixed top-0 w-full max-w-[430px] left-1/2 -translate-x-1/2 z-50 bg-[#F8FAFC] flex justify-between items-center px-4 h-16 shadow-sm">
      <div className="flex items-center gap-3">
        {showBack && (
          <button className="material-symbols-outlined text-[#00288e] text-2xl">arrow_back</button>
        )}
        <div className="w-10 h-10 rounded-full bg-[#d0e1fb] flex items-center justify-center overflow-hidden">
          <span className="material-symbols-outlined text-[#00288e] text-xl">person</span>
        </div>
        <div className="flex flex-col">
          <h1 className="text-[#1e3a8a] font-black tracking-tight text-xl leading-none">VAVA BUSINESS</h1>
          {date && <span className="text-[10px] text-[#505f76] mt-0.5">{date}</span>}
        </div>
      </div>
      <button className="text-[#1e40af] hover:opacity-75 transition-opacity p-2">
        <span className="material-symbols-outlined">calendar_today</span>
      </button>
    </header>
  );
}

// BottomNavBar — shared bottom navigation
export function BottomNav({ active }) {
  const items = [
    { id: 'dashboard', label: 'Accueil', icon: 'dashboard', href: '/' },
    { id: 'stocks', label: 'Stock', icon: 'inventory_2', href: '/stocks' },
    { id: 'ventes', label: 'Ventes', icon: 'point_of_sale', href: '/ventes' },
    { id: 'tresorerie', label: 'Tréso', icon: 'account_balance_wallet', href: '/tresorerie' },
    { id: 'crm', label: 'CRM', icon: 'groups', href: '/crm' },
    { id: 'grades', label: 'Notes', icon: 'school', href: '/grades' },
  ];

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] h-20 z-50 flex justify-around items-center px-2 bg-white shadow-nav rounded-t-3xl border-t border-slate-100">
      {items.map(item => {
        const isActive = active === item.id;
        return (
          <a
            key={item.id}
            href={item.href}
            onClick={e => { e.preventDefault(); window.history.pushState({}, '', item.href); window.dispatchEvent(new PopStateEvent('popstate')); }}
            className={`flex flex-col items-center justify-center px-3 py-1.5 rounded-xl transition-all duration-200 ${
              isActive ? 'text-[#1d4ed8] bg-blue-50/50' : 'text-slate-400 hover:bg-slate-50'
            }`}
          >
            <span className="material-symbols-outlined text-[22px]" style={isActive ? {fontVariationSettings:"'FILL' 1"} : {}}>
              {item.icon}
            </span>
            <span className="text-[10px] font-semibold mt-0.5">{item.label}</span>
          </a>
        );
      })}
    </nav>
  );
}

// FAB — Floating Action Button
export function FAB({ icon = 'add', onClick }) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-24 right-6 w-14 h-14 bg-[#00288e] text-white rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.2)] flex items-center justify-center z-40 active:scale-90 transition-transform"
    >
      <span className="material-symbols-outlined text-3xl">{icon}</span>
    </button>
  );
}

// Card wrapper
export function Card({ children, className = '', borderColor = '' }) {
  return (
    <div className={`bg-white rounded-xl shadow-card border border-slate-50 ${borderColor} ${className}`}>
      {children}
    </div>
  );
}

// Badge
export function Badge({ children, color = 'blue' }) {
  const colors = {
    blue: 'bg-blue-100 text-blue-700',
    green: 'bg-green-100 text-green-700',
    red: 'bg-red-100 text-red-700',
    orange: 'bg-orange-100 text-orange-700',
    gray: 'bg-slate-100 text-slate-500',
    yellow: 'bg-yellow-100 text-yellow-800',
  };
  return (
    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-tight ${colors[color] || colors.blue}`}>
      {children}
    </span>
  );
}
