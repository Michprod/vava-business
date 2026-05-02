import { useState } from 'react';
import { Card, Badge } from '../components/ui';

export default function Fournisseurs() {
  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto w-full">
      {/* KPI */}
      <Card className="p-4 flex items-center gap-4 border-l-4 border-l-[#ba1a1a]">
        <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center">
          <span className="material-symbols-outlined text-[#ba1a1a] text-2xl">account_balance</span>
        </div>
        <div>
          <p className="text-[10px] font-bold text-[#505f76] uppercase tracking-wider mb-0.5">Dettes Fournisseurs</p>
          <p className="text-[20px] font-bold text-[#ba1a1a]">450 000 FCFA</p>
        </div>
      </Card>

      {/* Liste Fournisseurs */}
      <section className="flex flex-col gap-4">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-[18px] font-bold text-[#1a1b22]">Mes Fournisseurs</h2>
          <button className="text-[#00288e] text-[12px] font-bold flex items-center gap-1 hover:bg-blue-50 px-2 py-1 rounded">
            <span className="material-symbols-outlined text-[16px]">filter_list</span>
            Filtrer
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2].map((i) => (
            <Card key={i} className="p-5 h-full flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#d0e1fb] rounded-xl flex items-center justify-center">
                    <span className="material-symbols-outlined text-[#00288e]">storefront</span>
                  </div>
                  <div>
                    <h3 className="text-[16px] font-bold text-[#1a1b22]">{i === 1 ? 'Emballage Pro SARL' : 'Chimie Afrique'}</h3>
                    <p className="text-[12px] text-[#505f76] flex items-center gap-1">
                      <span className="material-symbols-outlined text-[12px]">location_on</span> Abidjan, Marcory
                    </p>
                  </div>
                </div>
                <Badge color={i === 1 ? 'green' : 'red'}>{i === 1 ? 'Actif' : 'Dette'}</Badge>
              </div>

              <div className="bg-[#f4f2fc] rounded-lg p-3 flex justify-between items-center mb-4 mt-auto">
                <div>
                  <p className="text-[10px] text-[#505f76] uppercase">Solde actuel</p>
                  <p className={`text-[16px] font-bold ${i === 1 ? 'text-[#1a1b22]' : 'text-[#ba1a1a]'}`}>
                    {i === 1 ? '0 FCFA' : '450 000 FCFA'}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-[#505f76] uppercase">Dernier achat</p>
                  <p className="text-[12px] font-bold text-[#1a1b22]">Il y a 2j</p>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 py-2 bg-white border border-[#c4c5d5] rounded-lg text-[#1a1b22] text-[12px] font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors">
                  <span className="material-symbols-outlined text-[16px]">receipt_long</span>
                  Bons (5)
                </button>
                <button className="flex-1 py-2 bg-[#00288e] text-white rounded-lg text-[12px] font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity shadow-md">
                  <span className="material-symbols-outlined text-[16px]">add_shopping_cart</span>
                  Commander
                </button>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
