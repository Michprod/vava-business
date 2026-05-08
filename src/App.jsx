import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppLayout } from './components/AppLayout';
import Dashboard from './pages/Dashboard';
import Stocks from './pages/Stocks';
import Ventes from './pages/Ventes';
import Tresorerie from './pages/Tresorerie';
import CRM from './pages/CRM';
import Offres from './pages/Offres';
import Fournisseurs from './pages/Fournisseurs';
import Grades from './pages/Grades';

function App() {
  return (
    <Router>
      <AppLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/stocks" element={<Stocks />} />
          <Route path="/ventes" element={<Ventes />} />
          <Route path="/tresorerie" element={<Tresorerie />} />
          <Route path="/crm" element={<CRM />} />
          <Route path="/offres" element={<Offres />} />
          <Route path="/fournisseurs" element={<Fournisseurs />} />
          <Route path="/grades" element={<Grades />} />
        </Routes>
      </AppLayout>
    </Router>
  );
}

export default App;
