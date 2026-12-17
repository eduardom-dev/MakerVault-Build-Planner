export default function Header() {
  return (
    <header className="topbar">
      <div className="brand"><span className="brand-mark" aria-hidden="true">MV</span><span>MakerVault<span className="brand-sub">BUILD PLANNER / 02</span></span></div>
      <span className="local-status"><span aria-hidden="true" className="status-dot" /> LOCAL WORKSPACE</span>
    </header>
  );
}
