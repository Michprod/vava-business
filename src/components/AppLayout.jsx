import { useLocation } from 'react-router-dom';
import { TopBar, BottomNav } from './ui';

export function AppLayout({ children }) {
  const location = useLocation();
  const path = location.pathname;
  
  const getActiveTab = () => {
    if (path.includes('stocks')) return 'stocks';
    if (path.includes('ventes')) return 'ventes';
    if (path.includes('tresorerie')) return 'tresorerie';
    if (path.includes('crm')) return 'crm';
    if (path.includes('grades')) return 'grades';
    return 'dashboard';
  };
  
  const getTitle = () => {
    if (path.includes('stocks')) return 'Gestion des Stocks';
    if (path.includes('ventes')) return 'Nouvelle Vente';
    if (path.includes('tresorerie')) return 'Trésorerie';
    if (path.includes('crm')) return 'CRM 360°';
    if (path.includes('grades')) return 'Gestion des Notes';
    if (path.includes('fournisseurs')) return 'Mes Fournisseurs';
    if (path.includes('offres')) return 'Offres Commerciales';
    return 'Tableau de bord';
  };

  return (
    <div className="flex min-h-screen max-w-[1440px] mx-auto bg-white shadow-2xl overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-900 text-white border-r border-slate-800">
        <div className="p-6">
          <span className="text-xl font-extrabold tracking-tight text-blue-400">VAVA BUSINESS</span>
        </div>
        <nav className="flex-1 px-4 space-y-2 mt-4">
          <a href="/" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${getActiveTab() === 'dashboard' ? 'bg-blue-600/10 text-blue-400 border border-blue-400/20' : 'text-slate-400 hover:bg-slate-800'}`}>
            <span className="material-symbols-outlined">dashboard</span>
            <span className="font-medium">Accueil</span>
          </a>
          <a href="/stocks" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${getActiveTab() === 'stocks' ? 'bg-blue-600/10 text-blue-400 border border-blue-400/20' : 'text-slate-400 hover:bg-slate-800'}`}>
            <span className="material-symbols-outlined">inventory_2</span>
            <span className="font-medium">Stock</span>
          </a>
          <a href="/ventes" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${getActiveTab() === 'ventes' ? 'bg-blue-600/10 text-blue-400 border border-blue-400/20' : 'text-slate-400 hover:bg-slate-800'}`}>
            <span className="material-symbols-outlined">receipt_long</span>
            <span className="font-medium">Ventes</span>
          </a>
          <a href="/tresorerie" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${getActiveTab() === 'tresorerie' ? 'bg-blue-600/10 text-blue-400 border border-blue-400/20' : 'text-slate-400 hover:bg-slate-800'}`}>
            <span className="material-symbols-outlined">account_balance_wallet</span>
            <span className="font-medium">Tréso</span>
          </a>
          <a href="/crm" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${getActiveTab() === 'crm' ? 'bg-blue-600/10 text-blue-400 border border-blue-400/20' : 'text-slate-400 hover:bg-slate-800'}`}>
            <span className="material-symbols-outlined">groups</span>
            <span className="font-medium">CRM</span>
          </a>
          <a href="/grades" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${getActiveTab() === 'grades' ? 'bg-blue-600/10 text-blue-400 border border-blue-400/20' : 'text-slate-400 hover:bg-slate-800'}`}>
            <span className="material-symbols-outlined">school</span>
            <span className="font-medium">Notes</span>
          </a>
        </nav>
        <div className="p-6 mt-auto border-t border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border-2 border-blue-400 bg-slate-700 flex items-center justify-center font-bold">
              JD
            </div>
            <div>
              <p className="text-sm font-bold text-white">Jean Dupont</p>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider">Directeur</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen overflow-y-auto bg-slate-50 relative">
        
        {/* Mobile Header */}
        <div className="md:hidden">
          <TopBar title={getTitle()} />
        </div>

        {/* Desktop Header */}
        <header className="hidden md:flex sticky top-0 z-50 bg-white border-b border-slate-100 px-8 py-4 items-center justify-between">
          <div className="flex flex-col">
            <h1 className="text-xl font-semibold text-slate-900">{getTitle()}</h1>
            <span className="text-[12px] text-slate-500">Lundi, 24 Mai 2024</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
              <span className="material-symbols-outlined">search</span>
            </button>
            <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors relative">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-600 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-px bg-slate-200 mx-2"></div>
            <a href="/ventes" className="flex items-center gap-2 bg-[#00288e] text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg hover:shadow-blue-200 transition-all active:scale-95">
              <span className="material-symbols-outlined text-[18px]">add</span>
              Nouvelle Vente
            </a>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <main className="flex-1 w-full max-w-[1200px] mx-auto p-4 md:p-8 pt-20 pb-28 md:pt-8 md:pb-8">
          {children}
        </main>

        {/* Mobile Bottom Nav */}
        <div className="md:hidden">
          <BottomNav active={getActiveTab()} />
        </div>
      </div>
    </div>
  );
}
