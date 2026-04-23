import { useState } from 'react';
import { COLORS } from './theme';
import { Sidebar } from './components/layout/Sidebar';
import { Topbar }  from './components/layout/Topbar';
import { useHospitalData } from './hooks/useHospitalData';

// Pages
import { Dashboard }     from './pages/Dashboard';
import { Patients }      from './pages/Patients';
import { Doctors }       from './pages/Doctors';
import { Appointments }  from './pages/Appointments';
import { BedManagement } from './pages/BedManagement';
import { Prescriptions } from './pages/Prescriptions';
import { Billing }       from './pages/Billing';
import { Inventory }     from './pages/Inventory';
import { Staff }         from './pages/Staff';

export default function App() {
  const [activePage, setActivePage]   = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const data = useHospitalData();

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard     patients={data.patients} doctors={data.doctors} appointments={data.appointments} beds={data.beds} billing={data.billing} inventory={data.inventory} />;
      case 'patients':
        return <Patients      patients={data.patients} setPatients={data.setPatients} />;
      case 'doctors':
        return <Doctors       doctors={data.doctors}   setDoctors={data.setDoctors} />;
      case 'appointments':
        return <Appointments  appointments={data.appointments} setAppointments={data.setAppointments} patients={data.patients} doctors={data.doctors} />;
      case 'beds':
        return <BedManagement beds={data.beds} setBeds={data.setBeds} patients={data.patients} />;
      case 'prescriptions':
        return <Prescriptions prescriptions={data.prescriptions} setPrescriptions={data.setPrescriptions} patients={data.patients} doctors={data.doctors} />;
      case 'billing':
        return <Billing       billing={data.billing} setBilling={data.setBilling} patients={data.patients} doctors={data.doctors} />;
      case 'inventory':
        return <Inventory     inventory={data.inventory} setInventory={data.setInventory} />;
      case 'staff':
        return <Staff         staff={data.staff} setStaff={data.setStaff} />;
      default:
        return <Dashboard     patients={data.patients} doctors={data.doctors} appointments={data.appointments} beds={data.beds} billing={data.billing} inventory={data.inventory} />;
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', background: COLORS.navy, overflow: 'hidden' }}>
      <Sidebar
        active={activePage}
        onNavigate={setActivePage}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed((v) => !v)}
      />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Topbar active={activePage} />
        <main style={{ flex: 1, overflowY: 'auto', padding: 24 }}>
          {renderPage()}
        </main>
      </div>
    </div>
  );
}
