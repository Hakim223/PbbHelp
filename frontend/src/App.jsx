import { ColorModeContext, useMode } from './theme';
import { CssBaseline, ThemeProvider } from '@mui/material';
import { Routes, Route, useLocation } from 'react-router-dom';
import { useState } from 'react';
import Topbar from "./scenes/global/Topbar";
import Sidebar from "./scenes/global/Sidebar";
import Dashboard from "./scenes/dashboard";
import Team from './scenes/team';
import Login from './scenes/login';
import Signup from './scenes/signup';
import FormKeringananPBB from './scenes/pbbForm';
import PilihKategori from './scenes/pilihKategori';
import Calendar from "./scenes/calendar";
import { useUser } from './userContext';
import KanbanBoard from './scenes/kanban';
import LaporanRekapitulasiTahunan from './scenes/laporan';

function App() {
  const user = useUser();
  const location = useLocation();
  const [theme, colorMode] = useMode();

  const [teamData, setTeamData] = useState([]);

  const showShowBar = () => {
    const { pathname } = location;
    return !['/login', '/signup'].includes(pathname);
  };

  const handleFormSubmit = (formData) => {
    const newId = teamData.length + 1;
    const newUserData = { ...formData, id: newId, access: "user" };
    setTeamData([...teamData, newUserData]);
  };

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <div className="app">
        {showShowBar() && <Sidebar />}
          <main className="content">
          {showShowBar() && <Topbar />}
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/team" element={<Team teamData={teamData} />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/calendar" element={<Calendar />} />
              <Route path="/pilihkategori" element={<PilihKategori />} />
              <Route path="formpbb/:kategori" element={<FormKeringananPBB />} />
              <Route path="/kanban" element={<KanbanBoard />} />
              <Route path="/laporan" element={<LaporanRekapitulasiTahunan />} />
            </Routes>
          </main>
        </div>
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}

export default App;
