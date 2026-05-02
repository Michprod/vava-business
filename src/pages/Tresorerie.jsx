import { Card } from '../components/ui';

export default function Tresorerie() {
  return (
    <div className="flex flex-col gap-4 max-w-4xl mx-auto w-full">
      <Card className="p-6 bg-[#00288e] text-white flex flex-col items-center justify-center min-h-[300px]">
        <span className="material-symbols-outlined text-[64px] text-[#a8b8ff] mb-4">construction</span>
        <h2 className="text-[24px] font-bold text-center">Module en cours de développement</h2>
        <p className="text-[16px] text-[#dde1ff] text-center mt-4 max-w-lg">Le module complet de Trésorerie sera disponible dans la prochaine version de VAVA BUSINESS.</p>
      </Card>
    </div>
  );
}
