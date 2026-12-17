import { useRef, useState } from 'react';
import Header from './components/Header.jsx';
import BuildSettings from './components/BuildSettings.jsx';
import BuildSummary from './components/BuildSummary.jsx';
import MaterialList from './components/MaterialList.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [buildName, setBuildName] = useState('');
  const [category, setCategory] = useState('3D printing');
  const [materials, setMaterials] = useState([]);
  const nextMaterialId = useRef(1);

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
            <BuildSettings buildName={buildName} category={category} onNameChange={setBuildName} onCategoryChange={setCategory} />
            <MaterialList materials={materials} onAdd={addMaterial} onUpdate={updateMaterial} onRemove={removeMaterial} />
          </div>
          <aside className="side-column">
            <BuildSummary buildName={buildName} category={category} materialCount={materials.length} />
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}
