import { useState } from 'react';
import { Card, Badge } from '../components/ui';

const client = {
  nom: 'Jean-Pierre Kouamé',
  titre: 'Directeur Commercial, DistriPlus SARL',
  ville: 'Cocody, Riviera 3, Abidjan',
  tel: '+225 07 00 00 00 00',
  caTotal: '1 250 000 F',
  commandes: 12,
  solde: '45 000 F',
};

const historique = [
  { icon: 'local_shipping', color: 'bg-blue-50 text-blue-600', titre: 'Commande Livrée', date: "Aujourd'hui, 14:30", detail: 'Commande #C-8920' },
  { icon: 'payments', color: 'bg-green-50 text-green-600', titre: 'Paiement reçu', date: 'Hier, 09:15', detail: '125 000 F via Mobile Money' },
  { icon: 'description', color: 'bg-orange-50 text-orange-600', titre: 'Offre envoyée', date: '12 Oct 2023', detail: 'Offre #OF-332 • Valide 7j' },
];

export default function CRM() {
  return (
    <div className="flex flex-col md:flex-row gap-6">

      {/* Profil client & actions */}
      <div className="flex flex-col gap-6 w-full md:w-1/3">
        <Card className="p-5">
          <div className="flex flex-col items-center text-center">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-[#d0e1fb] border-4 border-[#eeedf7] flex items-center justify-center">
                <span className="material-symbols-outlined text-[#00288e] text-5xl">person</span>
              </div>
              <div className="absolute bottom-1 right-1 w-6 h-6 bg-green-500 border-2 border-white rounded-full"></div>
            </div>
            <h2 className="text-[24px] font-bold text-[#1a1b22] mt-4">{client.nom}</h2>
            <p className="text-[14px] text-[#505f76] mt-1">{client.titre}</p>
            <button className="mt-4 w-full flex items-center justify-center gap-3 bg-[#25D366] text-white py-3 rounded-xl font-medium hover:opacity-90 transition-all active:scale-95 shadow-lg shadow-green-200">
              <span className="material-symbols-outlined" style={{fontVariationSettings:"'FILL' 1"}}>chat</span>
              Contacter via WhatsApp
            </button>
          </div>
        </Card>

        {/* Infos contact */}
        <Card className="p-5">
          <h4 className="text-[12px] font-bold text-[#444653] uppercase tracking-wider mb-4">Informations</h4>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <span className="material-symbols-outlined text-[#b8c4ff]">location_on</span>
              <div>
                <p className="text-[14px] font-bold">Adresse</p>
                <p className="text-[14px] text-[#444653]">{client.ville}</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="material-symbols-outlined text-[#b8c4ff]">call</span>
              <div>
                <p className="text-[14px] font-bold">Téléphone</p>
                <p className="text-[14px] text-[#444653]">{client.tel}</p>
              </div>
            </div>
          </div>
        </Card>

        {/* CTA */}
        <button className="w-full bg-[#1e40af] text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-3 hover:bg-[#1e3a8a] active:scale-95 transition-all shadow-md">
          <span className="material-symbols-outlined">post_add</span>
          Créer une nouvelle offre
        </button>
      </div>

      <div className="flex flex-col gap-6 w-full md:w-2/3">
        {/* KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <Card className="p-4 flex flex-col items-center text-center col-span-2 md:col-span-1 border-b-4 border-b-[#00288e]">
            <span className="text-[10px] font-bold text-[#505f76] uppercase tracking-wider mb-1">CA TOTAL</span>
            <span className="text-[24px] font-bold text-[#00288e]">{client.caTotal}</span>
          </Card>
          <Card className="p-4 flex flex-col items-center text-center">
            <span className="text-[10px] font-bold text-[#505f76] uppercase tracking-wider mb-1">COMMANDES</span>
            <span className="text-[20px] font-semibold text-[#1a1b22]">{client.commandes}</span>
          </Card>
          <Card borderColor="border border-[#ffdad6] border-b-4 border-b-[#ba1a1a]" className="p-4 flex flex-col items-center text-center">
            <span className="text-[10px] font-bold text-[#ba1a1a] uppercase tracking-wider mb-1">SOLDE DÉBITEUR</span>
            <span className="text-[20px] font-semibold text-[#ba1a1a]">{client.solde}</span>
          </Card>
        </div>

        {/* Historique Timeline */}
        <Card className="p-5 flex-1">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-[20px] font-semibold text-[#1a1b22]">Historique</h3>
            <span className="text-[#00288e] font-semibold text-[14px] cursor-pointer hover:underline">Voir tout</span>
          </div>

          <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-[#00288e]/20 before:via-[#e3e1eb] before:to-transparent">
            {historique.map((h, i) => (
              <div key={i} className="relative flex items-start gap-4">
                <div className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${h.color} border-2 border-white shadow-sm`}>
                  <span className="material-symbols-outlined text-xl">{h.icon}</span>
                </div>
                <div className="flex flex-col pt-1">
                  <span className="text-[16px] font-bold text-[#1a1b22] leading-none">{h.titre}</span>
                  <span className="text-[12px] text-[#505f76] mt-1">{h.date} • {h.detail}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

    </div>
  );
}
