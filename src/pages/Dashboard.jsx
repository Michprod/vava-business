import { Card, Badge } from '../components/ui';

const today = 'Vendredi, 1 Mai 2026';

const stockAlerts = [
  { name: 'Essence de Rose', icon: 'water_drop', stock: '0 unités', statut: 'Rupture' },
  { name: "Huile d'Argan", icon: 'eco', stock: '2 unités', statut: 'Rupture' },
];

const commandes = [
  { ref: '#CMD-2024-089', client: 'Moussa Diop', montant: '45 000 FCFA' },
  { ref: '#CMD-2024-092', client: 'Sarah K.', montant: '12 500 FCFA' },
];

const dropshipping = [
  { produit: 'Kit Soins Bio', prix: '15 000', marge: 35, color: 'green' },
  { produit: 'Sérum Éclat', prix: '8 500', marge: 18, color: 'orange' },
  { produit: 'Coffret Deluxe', prix: '45 000', marge: 8, color: 'red' },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Trésorerie du Jour */}
        <section className="space-y-3 md:col-span-1">
          <h2 className="text-[20px] font-semibold text-[#1a1b22] px-1">Trésorerie du jour</h2>

          {/* Solde Net */}
          <Card borderColor="border-l-4 border-l-[#00288e]" className="p-5">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[10px] font-bold text-[#505f76] uppercase tracking-wider">Solde Net</p>
                <p className="text-[24px] font-bold text-[#00288e] mt-1">+157 500 FCFA</p>
              </div>
              <div className="p-2 bg-[#d0e1fb] rounded-lg">
                <span className="material-symbols-outlined text-[#00288e]">account_balance_wallet</span>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-2 gap-3">
            {/* Encaissements */}
            <Card borderColor="border-b-4 border-b-emerald-500" className="p-4">
              <p className="text-[10px] font-bold text-[#505f76] uppercase tracking-wider">Encaissements</p>
              <p className="text-[16px] font-bold text-emerald-600 mt-1">+245 000</p>
              <div className="flex items-center gap-1 text-[10px] text-emerald-500 mt-1">
                <span className="material-symbols-outlined text-[13px]">trending_up</span>
                <span>+12%</span>
              </div>
            </Card>
            {/* Décaissements */}
            <Card borderColor="border-b-4 border-b-[#ba1a1a]" className="p-4">
              <p className="text-[10px] font-bold text-[#505f76] uppercase tracking-wider">Décaissements</p>
              <p className="text-[16px] font-bold text-[#ba1a1a] mt-1">-87 500</p>
              <div className="flex items-center gap-1 text-[10px] text-[#ba1a1a] mt-1">
                <span className="material-symbols-outlined text-[13px]">trending_down</span>
                <span>+5%</span>
              </div>
            </Card>
          </div>
        </section>

        {/* Performances Dropshipping */}
        <section className="space-y-3 md:col-span-2">
          <h2 className="text-[20px] font-semibold text-[#1a1b22] px-1">Performances Dropshipping</h2>
          <Card className="p-2 h-full">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-50">
                  <th className="p-3 text-[10px] font-bold text-[#505f76] uppercase">Produit</th>
                  <th className="p-3 text-[10px] font-bold text-[#505f76] uppercase">Prix</th>
                  <th className="p-3 text-[10px] font-bold text-[#505f76] uppercase text-right">Marge</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {dropshipping.map((d, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-colors">
                    <td className="p-3 text-[14px] text-[#1a1b22]">{d.produit}</td>
                    <td className="p-3 text-[14px] font-bold text-[#1a1b22]">{d.prix}</td>
                    <td className="p-3 text-right">
                      <Badge color={d.color}>{d.marge}%</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </section>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Alertes Stock */}
        <section className="space-y-3">
          <div className="flex justify-between items-center px-1">
            <h2 className="text-[20px] font-semibold text-[#1a1b22]">Alertes Stock</h2>
            <span className="px-2 py-1 bg-[#ffdad6] text-[#93000a] rounded-full text-[10px] font-bold">3 ARTICLES</span>
          </div>
          <Card>
            <div className="divide-y divide-slate-100">
              {stockAlerts.map((a, i) => (
                <div key={i} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center">
                      <span className="material-symbols-outlined text-slate-400">{a.icon}</span>
                    </div>
                    <div>
                      <p className="text-[16px] font-bold text-[#1a1b22]">{a.name}</p>
                      <p className="text-[12px] text-[#505f76]">Reste: {a.stock}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Badge color="red">{a.statut}</Badge>
                    <button className="text-[#00288e] font-bold text-[12px] px-3 py-1 bg-[#dde1ff] rounded-lg active:scale-95 transition-all">
                      Commander
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </section>

        {/* Commandes en attente */}
        <section className="space-y-3">
          <h2 className="text-[20px] font-semibold text-[#1a1b22] px-1">Commandes en attente</h2>
          <div className="space-y-3">
            {commandes.map((c, i) => (
              <Card key={i} className="p-4 flex items-center gap-4 hover:bg-slate-50 transition-colors">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                  <span className="material-symbols-outlined">shopping_cart</span>
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <p className="text-[14px] font-bold text-[#1a1b22]">{c.ref}</p>
                    <p className="text-[14px] font-extrabold text-[#ba1a1a]">{c.montant}</p>
                  </div>
                  <div className="flex justify-between items-center mt-1">
                    <p className="text-[12px] text-[#505f76]">Client: {c.client}</p>
                    <span className="text-[9px] font-bold text-[#ba1a1a] bg-red-50 px-2 py-0.5 rounded uppercase">Reste à payer</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </div>
      
    </div>
  );
}
