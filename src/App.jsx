import { useRef, useState } from 'react';
import Header from './components/Header.jsx';
import BuildSettings from './components/BuildSettings.jsx';
import BuildSummary from './components/BuildSummary.jsx';
import MaterialList from './components/MaterialList.jsx';
import Footer from './components/Footer.jsx';
import BudgetPanel from './components/BudgetPanel.jsx';
import { lineCost, toCents } from './utils/money.js';

export default function App() {
  const [buildName, setBuildName] = useState('');
  const [category, setCategory] = useState('3D printing');
  const [materials, setMaterials] = useState([]);
  const nextMaterialId = useRef(1);
  const [budget, setBudget] = useState('');

  // Totals are calculated from state rather than stored in another state value.
  const totalCents = materials.reduce((total, material) => total + lineCost(material), 0);
  const budgetCents = toCents(budget);

  function changeBudget(value) {
    // Allow a blank value or a non-negative dollar amount with up to two decimals.
    if (value === '' || (/^\d*(\.\d{0,2})?$/.test(value) && Number(value) <= 999999999)) {
      setBudget(value);
    }
  }

  function addMaterial(material) {
    const newMaterial = { ...material, id: nextMaterialId.current };
    nextMaterialId.current += 1;
    setMaterials((previous) => [...previous, newMaterial]);
  }

  function updateMaterial(id, changes) {
    setMaterials((previous) => previous.map((material) =>
      material.id === id ? { ...material, ...changes } : material
    ));
  }

  function removeMaterial(id) {
    setMaterials((previous) => previous.filter((material) => material.id !== id));
  }

  return (
    <div className="shell">
      <Header />
      <main>
        <div className="hero">
          <p className="eyebrow">MAKER TOOLS / PROJECT 02</p>
          <h1>Build planner<span>.</span></h1>
          <p>From first idea to final assembly. Configure your next build in one workspace.</p>
        </div>
        <div className="workspace">
          <div className="main-column">
            <BuildSettings buildName={buildName} category={category} onNameChange={setBuildName} onCategoryChange={setCategory} budget={budget} onBudgetChange={changeBudget} />
            <MaterialList materials={materials} onAdd={addMaterial} onUpdate={updateMaterial} onRemove={removeMaterial} />
          </div>
          <aside className="side-column">
            <BuildSummary buildName={buildName} category={category} materialCount={materials.length} />
            <BudgetPanel budgetCents={budgetCents} totalCents={totalCents} />
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}
