import { useState, useEffect } from 'react';
import { Card, Badge } from '../components/ui';

// Données de démonstration (à remplacer par API calls)
const MOCK_CLASSES = [
  { id: 1, name: '6ème A', level: 'Collège', students: 25, subjects: ['Mathématiques', 'Français', 'Histoire'] },
  { id: 2, name: '5ème B', level: 'Collège', students: 28, subjects: ['Mathématiques', 'Physique', 'Anglais'] },
  { id: 3, name: '4ème A', level: 'Collège', students: 22, subjects: ['Français', 'SVT', 'Histoire'] },
];

const MOCK_STUDENTS = [
  { id: 1, firstName: 'Amadou', lastName: 'Diallo', currentAvg: 14.5, rank: 5 },
  { id: 2, firstName: 'Fatou', lastName: 'Ndiaye', currentAvg: 16.2, rank: 2 },
  { id: 3, firstName: 'Moussa', lastName: 'Ba', currentAvg: 12.8, rank: 12 },
  { id: 4, firstName: 'Aïcha', lastName: 'Fall', currentAvg: 15.9, rank: 3 },
  { id: 5, firstName: 'Ibrahima', lastName: 'Sy', currentAvg: 11.5, rank: 18 },
];

const MOCK_SUBJECTS = [
  { id: 1, name: 'Mathématiques', coefficient: 4, color: 'blue' },
  { id: 2, name: 'Français', coefficient: 4, color: 'emerald' },
  { id: 3, name: 'Histoire-Géo', coefficient: 2, color: 'orange' },
  { id: 4, name: 'SVT', coefficient: 2, color: 'green' },
  { id: 5, name: 'Physique-Chimie', coefficient: 2, color: 'purple' },
];

const TABS = [
  { id: 'overview', label: 'Vue d\'ensemble', icon: 'dashboard' },
  { id: 'grades', label: 'Saisie des notes', icon: 'edit_note' },
  { id: 'averages', label: 'Moyennes', icon: 'analytics' },
  { id: 'reportcards', label: 'Bulletins', icon: 'description' },
];

export default function Grades() {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedClass, setSelectedClass] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [grades, setGrades] = useState({});
  const [academicYear, setAcademicYear] = useState('2025-2026');
  const [term, setTerm] = useState('T1');
  const [isCalculating, setIsCalculating] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Simuler le chargement des données
  useEffect(() => {
    if (selectedClass && selectedSubject) {
      // Ici on ferait un appel API pour récupérer les notes existantes
      const initialGrades = {};
      MOCK_STUDENTS.forEach(student => {
        initialGrades[student.id] = {
          score: '',
          maxScore: 20,
          coefficient: 1,
          comment: '',
        };
      });
      setGrades(initialGrades);
    }
  }, [selectedClass, selectedSubject]);

  const handleGradeChange = (studentId, field, value) => {
    setGrades(prev => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        [field]: value,
      },
    }));
  };

  const handleBulkSave = () => {
    // Ici on ferait l'appel API POST /api/grades/bulk
    console.log('Saving grades:', grades);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleCalculateAverages = () => {
    setIsCalculating(true);
    // Simuler le calcul
    setTimeout(() => {
      setIsCalculating(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }, 2000);
  };

  const getAppreciation = (average) => {
    if (average >= 16) return { text: 'Très Bien', color: 'green' };
    if (average >= 14) return { text: 'Bien', color: 'blue' };
    if (average >= 12) return { text: 'Assez Bien', color: 'emerald' };
    if (average >= 10) return { text: 'Passable', color: 'orange' };
    return { text: 'Insuffisant', color: 'red' };
  };

  return (
    <div className="space-y-6">
      {/* Header avec sélecteurs */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#1a1b22]">Gestion des Notes</h1>
          <p className="text-sm text-[#505f76]">Saisie des évaluations et calcul des moyennes</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <select 
            value={academicYear} 
            onChange={(e) => setAcademicYear(e.target.value)}
            className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="2025-2026">2025-2026</option>
            <option value="2024-2025">2024-2025</option>
          </select>
          <select 
            value={term} 
            onChange={(e) => setTerm(e.target.value)}
            className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="T1">Trimestre 1</option>
            <option value="T2">Trimestre 2</option>
            <option value="T3">Trimestre 3</option>
          </select>
        </div>
      </div>

      {/* Navigation des onglets */}
      <div className="flex overflow-x-auto pb-2 gap-2">
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
              activeTab === tab.id 
                ? 'bg-[#00288e] text-white shadow-lg shadow-blue-200' 
                : 'bg-white text-[#505f76] hover:bg-slate-50 border border-slate-200'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Message de succès */}
      {showSuccess && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3 animate-pulse">
          <span className="material-symbols-outlined text-green-600">check_circle</span>
          <p className="text-green-800 font-medium">Opération réalisée avec succès !</p>
        </div>
      )}

      {/* CONTENU - Vue d'ensemble */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Statistiques */}
          <Card className="p-6 md:col-span-3">
            <h3 className="text-lg font-bold text-[#1a1b22] mb-4">Mes Classes</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {MOCK_CLASSES.map(cls => (
                <div 
                  key={cls.id}
                  onClick={() => setSelectedClass(cls.id)}
                  className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    selectedClass === cls.id 
                      ? 'border-[#00288e] bg-blue-50' 
                      : 'border-slate-100 hover:border-blue-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-bold text-[#1a1b22]">{cls.name}</h4>
                    <Badge color="blue">{cls.level}</Badge>
                  </div>
                  <div className="space-y-2 text-sm text-[#505f76]">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[16px]">group</span>
                      <span>{cls.students} élèves</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[16px]">school</span>
                      <span>{cls.subjects.length} matières</span>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {cls.subjects.map((subj, i) => (
                      <span key={i} className="text-[10px] px-2 py-1 bg-slate-100 rounded-full">
                        {subj}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Actions rapides */}
          <Card className="p-6 md:col-span-2">
            <h3 className="text-lg font-bold text-[#1a1b22] mb-4">Actions Rapides</h3>
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => setActiveTab('grades')}
                className="p-4 bg-blue-50 rounded-xl text-left hover:bg-blue-100 transition-colors"
              >
                <span className="material-symbols-outlined text-[#00288e] text-2xl mb-2">edit_note</span>
                <p className="font-bold text-[#1a1b22]">Saisir des notes</p>
                <p className="text-xs text-[#505f76]">Nouvelle évaluation</p>
              </button>
              <button 
                onClick={() => setActiveTab('averages')}
                className="p-4 bg-emerald-50 rounded-xl text-left hover:bg-emerald-100 transition-colors"
              >
                <span className="material-symbols-outlined text-emerald-600 text-2xl mb-2">analytics</span>
                <p className="font-bold text-[#1a1b22]">Calculer moyennes</p>
                <p className="text-xs text-[#505f76]">Mettre à jour les rangs</p>
              </button>
              <button 
                onClick={() => setActiveTab('reportcards')}
                className="p-4 bg-purple-50 rounded-xl text-left hover:bg-purple-100 transition-colors"
              >
                <span className="material-symbols-outlined text-purple-600 text-2xl mb-2">description</span>
                <p className="font-bold text-[#1a1b22]">Générer bulletins</p>
                <p className="text-xs text-[#505f76]">Trimestre en cours</p>
              </button>
              <button className="p-4 bg-orange-50 rounded-xl text-left hover:bg-orange-100 transition-colors">
                <span className="material-symbols-outlined text-orange-600 text-2xl mb-2">print</span>
                <p className="font-bold text-[#1a1b22]">Imprimer résultats</p>
                <p className="text-xs text-[#505f76]">Rapports et listes</p>
              </button>
            </div>
          </Card>

          {/* Résumé trimestre */}
          <Card className="p-6">
            <h3 className="text-lg font-bold text-[#1a1b22] mb-4">Trimestre {term}</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <span className="text-sm text-[#505f76]">Évaluations saisies</span>
                <span className="font-bold text-[#1a1b22]">127</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <span className="text-sm text-[#505f76]">Moyennes calculées</span>
                <span className="font-bold text-emerald-600">85</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <span className="text-sm text-[#505f76]">Bulletins générés</span>
                <span className="font-bold text-blue-600">42</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <span className="text-sm text-[#505f76]">Moyenne générale</span>
                <span className="font-bold text-[#00288e]">13.8/20</span>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* CONTENU - Saisie des notes */}
      {activeTab === 'grades' && (
        <div className="space-y-4">
          {/* Sélecteurs de classe et matière */}
          <Card className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#505f76] mb-2">Classe</label>
                <select 
                  value={selectedClass || ''} 
                  onChange={(e) => setSelectedClass(Number(e.target.value))}
                  className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Sélectionner une classe</option>
                  {MOCK_CLASSES.map(cls => (
                    <option key={cls.id} value={cls.id}>{cls.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#505f76] mb-2">Matière</label>
                <select 
                  value={selectedSubject || ''} 
                  onChange={(e) => setSelectedSubject(Number(e.target.value))}
                  className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Sélectionner une matière</option>
                  {MOCK_SUBJECTS.map(subj => (
                    <option key={subj.id} value={subj.id}>{subj.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#505f76] mb-2">Type d'évaluation</label>
                <select className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="devoir">Devoir</option>
                  <option value="interrogation">Interrogation</option>
                  <option value="composition">Composition</option>
                  <option value="examen">Examen</option>
                </select>
              </div>
            </div>
          </Card>

          {/* Tableau de saisie */}
          {selectedClass && selectedSubject && (
            <Card className="overflow-hidden">
              <div className="p-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#00288e]">edit_note</span>
                  <span className="font-bold text-[#1a1b22]">
                    Saisie des notes - {MOCK_CLASSES.find(c => c.id === selectedClass)?.name}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm text-[#505f76]">Coefficient:</span>
                  <input 
                    type="number" 
                    defaultValue={1}
                    min={1}
                    max={5}
                    className="w-16 px-2 py-1 border border-slate-200 rounded text-center"
                  />
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-bold text-[#505f76] uppercase">N°</th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-[#505f76] uppercase">Élève</th>
                      <th className="px-4 py-3 text-center text-xs font-bold text-[#505f76] uppercase">Note /20</th>
                      <th className="px-4 py-3 text-center text-xs font-bold text-[#505f76] uppercase">Coef.</th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-[#505f76] uppercase">Commentaire</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {MOCK_STUDENTS.map((student, index) => (
                      <tr key={student.id} className="hover:bg-slate-50">
                        <td className="px-4 py-3 text-sm text-[#505f76]">{index + 1}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">
                              {student.firstName[0]}{student.lastName[0]}
                            </div>
                            <div>
                              <p className="font-medium text-[#1a1b22]">{student.firstName} {student.lastName}</p>
                              <p className="text-xs text-[#505f76]">Moy: {student.currentAvg}/20 • Rang: {student.rank}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <input
                            type="number"
                            min="0"
                            max="20"
                            step="0.5"
                            value={grades[student.id]?.score || ''}
                            onChange={(e) => handleGradeChange(student.id, 'score', e.target.value)}
                            className="w-20 px-3 py-2 text-center border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="--"
                          />
                        </td>
                        <td className="px-4 py-3 text-center">
                          <span className="text-sm text-[#505f76]">{grades[student.id]?.coefficient || 1}</span>
                        </td>
                        <td className="px-4 py-3">
                          <input
                            type="text"
                            value={grades[student.id]?.comment || ''}
                            onChange={(e) => handleGradeChange(student.id, 'comment', e.target.value)}
                            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                            placeholder="Commentaire..."
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                <p className="text-sm text-[#505f76]">
                  {MOCK_STUDENTS.length} élèves • {Object.values(grades).filter(g => g.score).length} notes saisies
                </p>
                <button 
                  onClick={handleBulkSave}
                  className="flex items-center gap-2 bg-[#00288e] text-white px-6 py-2.5 rounded-xl font-medium hover:bg-blue-700 transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">save</span>
                  Enregistrer les notes
                </button>
              </div>
            </Card>
          )}

          {!selectedClass || !selectedSubject ? (
            <Card className="p-8 text-center">
              <span className="material-symbols-outlined text-4xl text-slate-300 mb-3">school</span>
              <p className="text-[#505f76]">Sélectionnez une classe et une matière pour commencer la saisie</p>
            </Card>
          ) : null}
        </div>
      )}

      {/* CONTENU - Moyennes */}
      {activeTab === 'averages' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-[#1a1b22]">Moyennes par classe</h3>
            <button 
              onClick={handleCalculateAverages}
              disabled={isCalculating}
              className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-xl font-medium hover:bg-emerald-700 transition-colors disabled:opacity-50"
            >
              {isCalculating ? (
                <>
                  <span className="material-symbols-outlined animate-spin">refresh</span>
                  Calcul en cours...
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined">calculate</span>
                  Calculer toutes les moyennes
                </>
              )}
            </button>
          </div>

          {MOCK_CLASSES.map(cls => (
            <Card key={cls.id} className="overflow-hidden">
              <div className="p-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[#00288e]">analytics</span>
                  <div>
                    <span className="font-bold text-[#1a1b22]">{cls.name}</span>
                    <span className="text-sm text-[#505f76] ml-2">({cls.students} élèves)</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-[#505f76]">Moy. classe: <strong className="text-[#00288e]">13.8/20</strong></span>
                  <span className="text-[#505f76]">Min: <strong>8.5</strong></span>
                  <span className="text-[#505f76]">Max: <strong>17.2</strong></span>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-bold text-[#505f76] uppercase">Rang</th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-[#505f76] uppercase">Élève</th>
                      <th className="px-4 py-3 text-center text-xs font-bold text-[#505f76] uppercase">Math (4)</th>
                      <th className="px-4 py-3 text-center text-xs font-bold text-[#505f76] uppercase">Fran (4)</th>
                      <th className="px-4 py-3 text-center text-xs font-bold text-[#505f76] uppercase">Hist (2)</th>
                      <th className="px-4 py-3 text-center text-xs font-bold text-[#505f76] uppercase">SVT (2)</th>
                      <th className="px-4 py-3 text-center text-xs font-bold text-[#505f76] uppercase">Moy. Gén.</th>
                      <th className="px-4 py-3 text-left text-xs font-bold text-[#505f76] uppercase">Appréciation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {MOCK_STUDENTS.map((student, index) => {
                      const avg = student.currentAvg;
                      const appreciation = getAppreciation(avg);
                      return (
                        <tr key={student.id} className="hover:bg-slate-50">
                          <td className="px-4 py-3">
                            <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold ${
                              index === 0 ? 'bg-yellow-100 text-yellow-700' :
                              index === 1 ? 'bg-slate-200 text-slate-700' :
                              index === 2 ? 'bg-orange-100 text-orange-700' :
                              'text-slate-500'
                            }`}>
                              {index + 1}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <p className="font-medium text-[#1a1b22]">{student.lastName} {student.firstName}</p>
                          </td>
                          <td className="px-4 py-3 text-center font-medium">{(avg + Math.random() * 2 - 1).toFixed(1)}</td>
                          <td className="px-4 py-3 text-center font-medium">{(avg + Math.random() * 2 - 1).toFixed(1)}</td>
                          <td className="px-4 py-3 text-center font-medium">{(avg + Math.random() * 2 - 1).toFixed(1)}</td>
                          <td className="px-4 py-3 text-center font-medium">{(avg + Math.random() * 2 - 1).toFixed(1)}</td>
                          <td className="px-4 py-3 text-center">
                            <span className={`font-bold ${avg >= 10 ? 'text-emerald-600' : 'text-red-600'}`}>
                              {avg.toFixed(2)}/20
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <Badge color={appreciation.color}>{appreciation.text}</Badge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* CONTENU - Bulletins */}
      {activeTab === 'reportcards' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-[#1a1b22]">Génération des bulletins</h3>
            <button className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-xl font-medium hover:bg-purple-700 transition-colors">
              <span className="material-symbols-outlined">auto_awesome</span>
              Générer tous les bulletins
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {MOCK_STUDENTS.map(student => (
              <Card key={student.id} className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
                      {student.firstName[0]}{student.lastName[0]}
                    </div>
                    <div>
                      <p className="font-bold text-[#1a1b22]">{student.firstName} {student.lastName}</p>
                      <p className="text-xs text-[#505f76]">6ème A • Rang: {student.rank}/{MOCK_STUDENTS.length}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-[#00288e]">{student.currentAvg.toFixed(1)}</p>
                    <p className="text-xs text-[#505f76]">/20</p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {student.currentAvg >= 10 ? (
                      <Badge color="green">Admis</Badge>
                    ) : (
                      <Badge color="red">À surveiller</Badge>
                    )}
                    <span className="text-xs text-[#505f76]">Trimestre {term}</span>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors" title="Voir">
                      <span className="material-symbols-outlined">visibility</span>
                    </button>
                    <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors" title="Télécharger PDF">
                      <span className="material-symbols-outlined">download</span>
                    </button>
                    <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors" title="Imprimer">
                      <span className="material-symbols-outlined">print</span>
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
