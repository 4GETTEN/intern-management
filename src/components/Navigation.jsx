/**
 * Component for navigation between different sections of the application.
 * Provides buttons to switch between Dashboard, Ajouter, Stat, Requête, Liste, and Nationalities Stat views.
 */
export default function Navigation({ activeTab, setActiveTab }) {
  return (
    <div className="nav" role="navigation" aria-label="Main navigation">
      <button type="button" className={`nav-button ${activeTab === "dashboard" ? "active" : ""}`} onClick={() => setActiveTab("dashboard")}>Dashboard</button>
      <button type="button" className={`nav-button ${activeTab === "add" ? "active" : ""}`} onClick={() => setActiveTab("add")}>Ajouter</button>
      <button type="button" className={`nav-button ${activeTab === "stat" ? "active" : ""}`} onClick={() => setActiveTab("stat")}>Stat</button>
      <button type="button" className={`nav-button ${activeTab === "request" ? "active" : ""}`} onClick={() => setActiveTab("request")}>Requête</button>
      <button type="button" className={`nav-button ${activeTab === "list" ? "active" : ""}`} onClick={() => setActiveTab("list")}>Liste</button>
      <button type="button" className={`nav-button ${activeTab === "nationalities" ? "active" : ""}`} onClick={() => setActiveTab("nationalities")}>Nationalities Stat</button>
    </div>
  );
}
