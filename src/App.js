import Sidebar from './Sidebar';
import Dashboard from './Dashboard';
import FoodCourt from './FoodCourt';
import Buildings from './Buildings';
import HabitTracker from './HabitTracker';
import StudyMaterials from './StudyMaterials';
import Professors from './Professors';
import Events from './Events';

const App = () => {
  const [activeSection, setActiveSection] = useState('dashboard');

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard />;
      case 'foodcourt':
        return <FoodCourt />;
      case 'buildings':
        return <Buildings />;
      case 'habittracker':
        return <HabitTracker />;
      case 'studymaterials':
        return <StudyMaterials />;
      case 'professors':
        return <Professors />;
      case 'events':
        return <Events />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app">
      <Sidebar setActiveSection={setActiveSection} />
      <main className="main-content">
        {renderSection()}
      </main>
    </div>
  );
};

export default App;