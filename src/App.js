import React, { useState } from "react";
import "./App.css";

function App() {
  const [activeSection, setActiveSection] = useState("dashboard");

  // Données dynamiques
  const [personnel, setPersonnel] = useState([]);
  const [conges, setConges] = useState([]);
  const [evaluations, setEvaluations] = useState([]);

  // Modals
  const [showEmployeeModal, setShowEmployeeModal] = useState(false);
  const [showLeaveModal, setShowLeaveModal] = useState(false);
  const [showEvaluationModal, setShowEvaluationModal] = useState(false);

  // Formulaires
  const [employeeForm, setEmployeeForm] = useState({ nom: "", prenom: "", poste: "", dept: "", date: "" });
  const [leaveForm, setLeaveForm] = useState({ nom: "", debut: "", fin: "", type: "" });
  const [evaluationForm, setEvaluationForm] = useState({ nom: "", type: "" });

  // Fonctions d'ajout
  const addEmployee = (e) => {
    e.preventDefault();
    setPersonnel([...personnel, employeeForm]);
    setEmployeeForm({ nom: "", prenom: "", poste: "", dept: "", date: "" });
    setShowEmployeeModal(false);
  };

  const addLeave = (e) => {
    e.preventDefault();
    setConges([...conges, leaveForm]);
    setLeaveForm({ nom: "", debut: "", fin: "", type: "" });
    setShowLeaveModal(false);
  };

  const addEvaluation = (e) => {
    e.preventDefault();
    setEvaluations([...evaluations, evaluationForm]);
    setEvaluationForm({ nom: "", type: "" });
    setShowEvaluationModal(false);
  };

  return (
    <div className="app-container">
      <header>
        <h1>Gestion du Personnel Administratif</h1>
        <nav>
          <ul>
            <li><button onClick={() => setActiveSection("dashboard")}>Tableau de bord</button></li>
            <li><button onClick={() => setActiveSection("personnel")}>Personnel</button></li>
            <li><button onClick={() => setActiveSection("conges")}>Congés</button></li>
            <li><button onClick={() => setActiveSection("evaluations")}>Évaluations</button></li>
            <li><button onClick={() => setActiveSection("statistiques")}>Statistiques</button></li>
          </ul>
        </nav>
      </header>

      <main>
        {/* Tableau de bord */}
        {activeSection === "dashboard" && (
          <section className="content-section fade-in">
            <h2>Tableau de bord</h2>
            <div className="stats-container">
              <div className="stat-card"><h3>Total Personnel</h3><p>{personnel.length}</p></div>
              <div className="stat-card"><h3>En congé</h3><p>{conges.length}</p></div>
              <div className="stat-card"><h3>Évaluations</h3><p>{evaluations.length}</p></div>
            </div>
          </section>
        )}

        {/* Personnel */}
        {activeSection === "personnel" && (
          <section className="content-section fade-in">
            <h2>Gestion du Personnel</h2>
            <button onClick={() => setShowEmployeeModal(true)}>Ajouter un employé</button>
            {personnel.length > 0 && (
              <table>
                <thead>
                  <tr>
                    <th>Nom</th>
                    <th>Prénom</th>
                    <th>Poste</th>
                    <th>Département</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {personnel.map((p, i) => (
                    <tr key={i}>
                      <td>{p.nom}</td>
                      <td>{p.prenom}</td>
                      <td>{p.poste}</td>
                      <td>{p.dept}</td>
                      <td>{p.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        )}

        {/* Congés */}
        {activeSection === "conges" && (
          <section className="content-section fade-in">
            <h2>Gestion des Congés</h2>
            <button onClick={() => setShowLeaveModal(true)}>Demander un congé</button>
            {conges.length > 0 && (
              <table>
                <thead>
                  <tr>
                    <th>Nom</th>
                    <th>Début</th>
                    <th>Fin</th>
                    <th>Type</th>
                  </tr>
                </thead>
                <tbody>
                  {conges.map((c, i) => (
                    <tr key={i}>
                      <td>{c.nom}</td>
                      <td>{c.debut}</td>
                      <td>{c.fin}</td>
                      <td>{c.type}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        )}

        {/* Évaluations */}
        {activeSection === "evaluations" && (
          <section className="content-section fade-in">
            <h2>Évaluations</h2>
            <button onClick={() => setShowEvaluationModal(true)}>Nouvelle évaluation</button>
            {evaluations.length > 0 && (
              <table>
                <thead>
                  <tr>
                    <th>Nom</th>
                    <th>Type</th>
                  </tr>
                </thead>
                <tbody>
                  {evaluations.map((e, i) => (
                    <tr key={i}>
                      <td>{e.nom}</td>
                      <td>{e.type}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        )}

        {/* Statistiques */}
        {activeSection === "statistiques" && (
          <section className="content-section fade-in">
            <h2>Statistiques</h2>
            <p>Total Personnel: {personnel.length}</p>
            <p>En congé: {conges.length}</p>
            <p>Évaluations: {evaluations.length}</p>
          </section>
        )}
      </main>

      <footer>
        <p>Système de Gestion du Personnel Administratif © 2023</p>
      </footer>

      {/* Modals */}
      {showEmployeeModal && (
        <div className="modal fade-in">
          <div className="modal-content">
            <span className="close" onClick={() => setShowEmployeeModal(false)}>&times;</span>
            <h2>Ajouter un employé</h2>
            <form onSubmit={addEmployee}>
              <input type="text" placeholder="Nom" value={employeeForm.nom} onChange={e => setEmployeeForm({...employeeForm, nom: e.target.value})} required />
              <input type="text" placeholder="Prénom" value={employeeForm.prenom} onChange={e => setEmployeeForm({...employeeForm, prenom: e.target.value})} required />
              <input type="text" placeholder="Poste" value={employeeForm.poste} onChange={e => setEmployeeForm({...employeeForm, poste: e.target.value})} required />
              <select value={employeeForm.dept} onChange={e => setEmployeeForm({...employeeForm, dept: e.target.value})} required>
                <option value="">Département</option>
                <option value="RH">RH</option>
                <option value="Finance">Finance</option>
                <option value="IT">IT</option>
                <option value="Admin">Admin</option>
              </select>
              <input type="date" value={employeeForm.date} onChange={e => setEmployeeForm({...employeeForm, date: e.target.value})} required />
              <button type="submit">Enregistrer</button>
            </form>
          </div>
        </div>
      )}

      {showLeaveModal && (
        <div className="modal fade-in">
          <div className="modal-content">
            <span className="close" onClick={() => setShowLeaveModal(false)}>&times;</span>
            <h2>Nouvelle demande de congé</h2>
            <form onSubmit={addLeave}>
              <input type="text" placeholder="Nom Employé" value={leaveForm.nom} onChange={e => setLeaveForm({...leaveForm, nom: e.target.value})} required />
              <input type="date" value={leaveForm.debut} onChange={e => setLeaveForm({...leaveForm, debut: e.target.value})} required />
              <input type="date" value={leaveForm.fin} onChange={e => setLeaveForm({...leaveForm, fin: e.target.value})} required />
              <select value={leaveForm.type} onChange={e => setLeaveForm({...leaveForm, type: e.target.value})} required>
                <option value="">Type de congé</option>
                <option value="Annuel">Annuel</option>
                <option value="Maladie">Maladie</option>
              </select>
              <button type="submit">Demander</button>
            </form>
          </div>
        </div>
      )}

      {showEvaluationModal && (
        <div className="modal fade-in">
          <div className="modal-content">
            <span className="close" onClick={() => setShowEvaluationModal(false)}>&times;</span>
            <h2>Nouvelle Évaluation</h2>
            <form onSubmit={addEvaluation}>
              <input type="text" placeholder="Nom Employé" value={evaluationForm.nom} onChange={e => setEvaluationForm({...evaluationForm, nom: e.target.value})} required />
              <select value={evaluationForm.type} onChange={e => setEvaluationForm({...evaluationForm, type: e.target.value})} required>
                <option value="">Type d’évaluation</option>
                <option value="Performance">Performance</option>
                <option value="Annuel">Annuel</option>
              </select>
              <button type="submit">Enregistrer</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
