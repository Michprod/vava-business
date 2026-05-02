import { Card, Badge } from '../components/ui';

export default function Offres() {
  const offres = [
    {
      id: 'OF-2024-112',
      client: 'Pharmacie La Grâce',
      montant: '850 000',
      date: '12 Oct 2024',
      validite: '3 Jours',
      statut: 'En attente',
      color: 'orange'
    },
    {
      id: 'OF-2024-110',
      client: 'Boutique Cosmétique',
      montant: '245 000',
      date: '10 Oct 2024',
      validite: 'Expiré',
      statut: 'Rejeté',
      color: 'red'
    },
    {
      id: 'OF-2024-108',
      client: 'Supermarché Pro',
      montant: '1 200 000',
      date: '08 Oct 2024',
      validite: '-',
      statut: 'Validé',
      color: 'green'
    }
  ];

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto w-full">
      {/* Résumé */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="p-6 bg-[#00288e] text-white">
          <span className="text-[12px] font-bold text-[#a8b8ff] uppercase tracking-wider mb-2 block">En attente</span>
          <span className="text-[32px] font-bold">12</span>
        </Card>
        <Card className="p-6 border border-[#e3e1eb]">
          <span className="text-[12px] font-bold text-[#505f76] uppercase tracking-wider mb-2 block">Ce mois</span>
          <span className="text-[32px] font-bold text-[#1a1b22]">2.4M FCFA</span>
        </Card>
      </div>

      {/* Liste des offres */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {offres.map((o, i) => (
          <Card key={i} className="p-5 flex flex-col">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="text-[16px] font-bold text-[#1a1b22]">{o.client}</h3>
                <p className="text-[12px] text-[#505f76] mt-0.5">{o.id}</p>
              </div>
              <Badge color={o.color}>{o.statut}</Badge>
            </div>

            <div className="flex justify-between items-end mb-4 mt-auto">
              <div>
                <p className="text-[10px] text-[#757684] uppercase font-bold tracking-wider mb-0.5">Montant Total</p>
                <p className="text-[20px] font-bold text-[#00288e] leading-none">{o.montant} <span className="text-[12px]">FCFA</span></p>
              </div>
              <div className="text-right">
                <p className="text-[12px] text-[#505f76]">Créée le {o.date}</p>
                {o.validite !== '-' && (
                  <p className={`text-[12px] font-semibold mt-0.5 ${o.color === 'red' ? 'text-[#ba1a1a]' : 'text-orange-600'}`}>
                    Valide: {o.validite}
                  </p>
                )}
              </div>
            </div>

            {o.statut === 'En attente' && (
              <div className="flex gap-2 pt-4 border-t border-[#f4f2fc]">
                <button className="flex-1 py-2 rounded-lg border border-[#c4c5d5] text-[#1a1b22] text-[14px] font-bold hover:bg-slate-50 transition-colors">
                  Modifier
                </button>
                <button className="flex-1 py-2 rounded-lg bg-[#00288e] text-white text-[14px] font-bold hover:opacity-90 transition-opacity">
                  Valider (Vente)
                </button>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}
