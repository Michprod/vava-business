import { useState } from 'react';
import { Card, Badge } from '../components/ui';

const [TAB_DS, TAB_PF] = ['dropshipping', 'produit_fini'];

export default function Ventes() {
  const [tab, setTab] = useState(TAB_DS);
  const [pv, setPv] = useState('50000');
  const [pa, setPa] = useState('30000');
  const [fe, setFe] = useState('5000');
  const [fs, setFs] = useState('2000');

  const marge = parseInt(pv || 0) - parseInt(pa || 0) - parseInt(fe || 0) - parseInt(fs || 0);
  const taux = parseInt(pv || 1) > 0 ? Math.round((marge / parseInt(pv)) * 100) : 0;
  const perf = taux >= 30 ? { label: 'Excellent', color: 'text-green-700', bg: 'bg-green-50 border-green-100' }
             : taux >= 15 ? { label: 'Modérée', color: 'text-orange-700', bg: 'bg-orange-50 border-orange-100' }
             : { label: 'Faible', color: 'text-red-700', bg: 'bg-red-50 border-red-100' };

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto">
      {/* Tab switcher */}
      <div className="bg-[#f4f2fc] p-1 rounded-xl flex w-full md:w-96">
        {[{ id: TAB_DS, label: 'Dropshipping' }, { id: TAB_PF, label: 'Produit Fini' }].map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex-1 py-2 text-center text-[12px] font-bold rounded-lg transition-all ${tab === t.id ? 'bg-white shadow-sm text-[#00288e]' : 'text-[#444653]'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === TAB_DS && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-6">
            {/* Form Grid */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Prix de vente client (PV)', val: pv, set: setPv },
                { label: "Coût d'achat (PA)", val: pa, set: setPa },
                { label: "Frais d'expédition (FE)", val: fe, set: setFe },
                { label: 'Frais de service (FS)', val: fs, set: setFs },
              ].map((f, i) => (
                <div key={i} className="flex flex-col gap-2">
                  <label className="text-[12px] text-[#444653]">{f.label}</label>
                  <div className="relative">
                    <input
                      type="number"
                      value={f.val}
                      onChange={e => f.set(e.target.value)}
                      className="w-full bg-white border border-[#c4c5d5] rounded-xl px-4 py-3 text-[16px] font-medium focus:ring-2 focus:ring-[#00288e] focus:border-[#00288e] outline-none"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[12px] text-[#757684]">FCFA</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Paiement */}
            <section className="flex flex-col gap-4">
              <h2 className="text-[20px] font-semibold text-[#1a1b22]">Paiement</h2>
              <Card className="p-5 flex flex-col gap-4 border border-blue-100">
                <div className="flex flex-col gap-2">
                  <label className="text-[12px] text-[#444653]">Montant encaissé aujourd'hui</label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Entrez le montant"
                      className="w-full bg-[#f4f2fc] border-none rounded-xl px-4 py-4 text-[20px] font-semibold text-[#00288e] focus:ring-2 focus:ring-[#00288e] outline-none"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[12px] text-[#00288e] font-bold">FCFA</span>
                  </div>
                </div>
                <div className="flex justify-between items-center px-2 pt-2 border-t border-slate-100">
                  <span className="text-[14px] text-[#444653] italic">Reste à payer</span>
                  <span className="text-[16px] font-bold text-[#1a1b22]">{parseInt(pv || 0).toLocaleString()} FCFA</span>
                </div>
              </Card>
            </section>
          </div>

          <div className="space-y-6">
            {/* Marge Card */}
            <Card className="p-5">
              <div className="flex justify-between items-center mb-4">
                <span className="text-[11px] font-bold text-[#444653] uppercase tracking-wider">Calcul de Marge Automatique</span>
                <span className="material-symbols-outlined text-[#b8c4ff]">insights</span>
              </div>
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-[12px] text-[#757684]">Marge Nette</p>
                  <p className="text-[24px] font-bold text-[#00288e]">{marge.toLocaleString()} <span className="text-[14px]">FCFA</span></p>
                </div>
                <div className={`px-3 py-1 rounded-full flex items-center gap-1 border ${perf.bg}`}>
                  <span className={`text-[16px] font-bold ${perf.color}`}>{taux}%</span>
                  <span className="material-symbols-outlined text-lg" style={{fontVariationSettings:"'FILL' 1"}}>trending_up</span>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-[#f4f2fc] flex justify-between text-[12px] text-[#444653]">
                <span>Performance : <span className={`font-bold ${perf.color}`}>{perf.label}</span></span>
                <span>Seuil : 30%</span>
              </div>
            </Card>

            <button className="w-full bg-[#00288e] text-white py-4 rounded-xl font-bold text-[16px] flex items-center justify-center gap-2 hover:bg-[#001f70] active:scale-95 transition-all shadow-xl shadow-blue-900/20">
              <span className="material-symbols-outlined">receipt_long</span>
              Générer l'offre et encaisser
            </button>
          </div>
        </div>
      )}

      {tab === TAB_PF && (
        <div className="max-w-md">
          <Card className="p-5">
            <div className="flex flex-col gap-2 mb-4">
              <label className="text-[12px] text-[#444653]">Sélectionner un produit</label>
              <div className="bg-white border border-[#c4c5d5] rounded-xl px-4 py-3 flex justify-between items-center cursor-pointer hover:border-blue-400">
                <span className="text-[16px]">Parfum Nuit d'Orient 50ml</span>
                <span className="material-symbols-outlined text-[#757684]">expand_more</span>
              </div>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3 mb-6">
              <span className="material-symbols-outlined text-amber-600">warning</span>
              <p className="text-[12px] text-amber-900">Attention : La validation déduira automatiquement les matières premières de la recette (BOM).</p>
            </div>
            <button className="w-full bg-[#00288e] text-white py-4 rounded-xl font-bold text-[16px] flex items-center justify-center gap-2 hover:bg-[#001f70] active:scale-95 transition-all">
              <span className="material-symbols-outlined">receipt_long</span>
              Valider la Vente
            </button>
          </Card>
        </div>
      )}
    </div>
  );
}
