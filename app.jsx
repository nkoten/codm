/* >>> app.jsx <<< */
import React from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Routes, Route, Link } from 'react-router-dom';
// --- componentes
import Sidebar, { icons } from './components/Sidebar.jsx';
// --- pages ---
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import CodmSensiFinder from './pages/CodmSensiFinder.jsx';
import CodmProManual from './pages/CodmProManual.jsx';
import CodmProAcademy from './pages/CodmProAcademy.jsx';
import DamascoSkinTracker from './pages/DamascoSkinTracker.jsx';
import NKConfig from './pages/NKConfig.jsx';

/* --- render list --- */
const renderList = [
  { Element: Home, path: '/', label: 'Home' },
  { Element: About, path: '/about', label: 'About' },
  { Element: CodmSensiFinder, path: '/sensi-finder', label: 'sensi finder' },
  { Element: CodmProManual, path: '/pro-manual', label: 'pro manual' },
  { Element: CodmProAcademy, path: '/pro-academy', label: 'pro academia' },
  {
    Element: DamascoSkinTracker,
    path: '/get-damasco-skin',
    label: 'pegar damasco',
  },
  { Element: NKConfig, path: '/nkconfig', label: 'nkconfig' },
];

/* --- componentes internos --- */
const NavLink = ({ label, to }) => (
  <Link to={to} className="hover:text-amber-400 transition-colors">
    {label}
  </Link>
);

/* --- renderer --- */
const Renderer = ({ renderList }) => (
  <main className="flex !w-[100dvw] !h-[100dvh] flex-1 bg-white !p-0">
    <Sidebar items={renderList} />
    <section className="flex flex-col flex-1 !h-[100dvh] overflow-y-scroll m-0 p-0">
      <Routes>
        {renderList.map((item) => (
          <Route key={item.path} path={item.path} element={<item.Element />} />
        ))}
      </Routes>
    </section>
  </main>
);

/**
- --- default --- */
export default function App() {
  return (
    <HashRouter>
      <Renderer renderList={renderList} />
    </HashRouter>
  );
}

createRoot(document.getElementById('app_root')).render(<App />);
