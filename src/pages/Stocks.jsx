import { useState } from 'react';
import { Card, Badge } from '../components/ui';

const produits = [
  {
    id: 1, sku: 'VAVA-PRF-001', nom: "Parfum Nuit d'Orient 50ml", stock: 42, statut: 'ok',
    bom: [
      { icon: 'water_drop', comp: 'Alcool', qte: '30ml' },
      { icon: 'science', comp: 'Essence', qte: '15ml' },
      { icon: 'humidity_mid', comp: 'Eau', qte: '5ml' },
    ]
  },
  {
    id: 2, sku: 'VAVA-PRF-002', nom: "Parfum Brise d'Été 50ml", stock: 12, statut: 'low', bom: []
  },
];

export default function Stocks() {
  const [tab, setTab] = useState('finis');
  const [bomOpen, setBomOpen] = useState(null);

  return (
    <div className="flex flex-col gap-6">
      {/* Tab switcher */}
      <nav className="flex w-full md:w-96 bg-[#f4f2fc] rounded-xl p-1 gap-1">
        <button
          onClick={() => setTab('finis')}
          className={`flex-1 py-2 text-center text-[14px] rounded-lg transition-all ${tab === 'finis' ? 'bg-white shadow-sm text-[#00288e] font-bold' : 'text-[#505f76]'}`}
        >
          Produits Finis
        </button>
        <button
          onClick={() => setTab('matieres')}
          className={`flex-1 py-2 text-center text-[14px] rounded-lg transition-all ${tab === 'matieres' ? 'bg-white shadow-sm text-[#00288e] font-bold' : 'text-[#505f76]'}`}
        >
          Matières Premières
        </button>
      </nav>

      {/* Products list */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {produits.map(p => (
          <Card key={p.id} className="p-5 h-full flex flex-col">
            <div className="flex items-start justify-between mb-4">
              <div className="flex gap-4">
                <div className="w-16 h-16 rounded-lg bg-blue-50 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[#00288e] text-3xl">water_drop</span>
                </div>
                <div>
                  <h3 className="text-[16px] font-bold text-[#1a1b22]">{p.nom}</h3>
                  <p className="text-[12px] text-[#505f76] mt-1">SKU: {p.sku}</p>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <Badge color={p.statut === 'ok' ? 'green' : 'gray'}>
                  {p.statut === 'ok' ? 'EN STOCK' : 'STOCK BAS'}
                </Badge>
                <p className={`text-[24px] font-bold mt-1 ${p.statut === 'ok' ? 'text-[#00288e]' : 'text-slate-400'}`}>
                  {p.stock} uts
                </p>
              </div>
            </div>

            <div className="mt-auto">
              {p.bom.length > 0 && (
                <div className="flex flex-col gap-3">
                  <button
                    onClick={() => setBomOpen(bomOpen === p.id ? null : p.id)}
                    className="w-full py-3 px-4 bg-[#f4f2fc] rounded-lg flex items-center justify-between hover:bg-[#d0e1fb]/30 transition-colors"
                  >
                    <span className="text-[#00288e] font-medium text-[14px]">Voir la recette (BOM)</span>
                    <span className="material-symbols-outlined text-[#00288e]">
                      {bomOpen === p.id ? 'expand_less' : 'expand_more'}
                    </span>
                  </button>

                  {bomOpen === p.id && (
                    <div className="bg-[#fbf8ff] rounded-lg p-4 border border-[#c4c5d5]/30 flex flex-col gap-3">
                      {p.bom.map((b, i) => (
                        <div key={i} className={`flex items-center justify-between ${i < p.bom.length - 1 ? 'border-b border-dashed border-[#c4c5d5] pb-2' : ''}`}>
                          <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-[#505f76] text-lg">{b.icon}</span>
                            <span className="text-[14px] text-[#1a1b22]">{b.comp}</span>
                          </div>
                          <span className="text-[14px] font-semibold text-[#00288e]">{b.qte}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </Card>
        ))}
      </section>
    </div>
  );
}
