import { useEffect, useState } from "react";

type Enseignant = {
  numEns: string;
  nom: string;
  nbHeures: number;
  tauxHoraire: number;
  salaire: number;
};

export default function Listage() {
  const [enseignants, setEnseignants] = useState<Enseignant[]>([]);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [editForm, setEditForm] = useState<Partial<Enseignant>>({});
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState<boolean | null>(null);

  // Charger les enseignants
  const fetchEnseignants = async () => {
    try {
      const res = await fetch("http://localhost:3000/enseignants");
      const data = await res.json();
      setEnseignants(data);
    } catch {
      setMessage("Erreur de connexion au serveur");
      setSuccess(false);
    }
  };

  useEffect(() => {
    fetchEnseignants();
  }, []);

  // Début de modification
  const handleEdit = (index: number) => {
    setEditIndex(index);
    setEditForm({ ...enseignants[index] });
    setMessage("");
    setSuccess(null);
  };

  // Changement dans le formulaire de modification
  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  // Soumission de la modification
  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editIndex === null) return;
    try {
      const res = await fetch(
        `http://localhost:3000/enseignants/${enseignants[editIndex].numEns}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            // numEns: enseignants[editIndex].numEns,
            nom: editForm.nom,
            nbHeures: Number(editForm.nbHeures),
            tauxHoraire: Number(editForm.tauxHoraire),
          }),
        }
      );
      const data = await res.json();
      if (res.ok) {
        setSuccess(true);
        setMessage(data.message || "Modification réussie");
        setEditIndex(null);
        fetchEnseignants();
      } else {
        setSuccess(false);
        setMessage(data.message || "Modification échouée");
      }
    } catch {
      setSuccess(false);
      setMessage("Erreur de connexion au serveur");
    }
  };

  // Suppression d'un enseignant
  const handleDelete = async (numEns: string) => {
    if (!window.confirm("Voulez-vous vraiment supprimer cet enseignant ?")) return;
    try {
      const res = await fetch(
        `http://localhost:3000/enseignants/${numEns}`,
        { method: "DELETE" }
      );
      const data = await res.json();
      if (res.ok) {
        setSuccess(true);
        setMessage(data.message || "Suppression réussie");
        fetchEnseignants();
      } else {
        setSuccess(false);
        setMessage(data.message || "Suppression échouée");
      }
    } catch {
      setSuccess(false);
      setMessage("Erreur de connexion au serveur");
    }
  };

  // Annuler la modification
  const handleCancel = () => {
    setEditIndex(null);
    setEditForm({});
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-gray-800 p-8 rounded shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center">Liste des Enseignants</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full text-center">
          <thead>
            <tr className="bg-gray-700">
              <th className="py-2 px-4">Nom</th>
              <th className="py-2 px-4">Nombre d'heures</th>
              <th className="py-2 px-4">Taux horaire</th>
              <th className="py-2 px-4">Salaire</th>
              <th className="py-2 px-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {enseignants.map((ens, idx) =>
              editIndex === idx ? (
                <tr key={ens.numEns} className="bg-gray-600">
                  <td className="py-2 px-4">
                    <input
                      type="text"
                      name="nom"
                      value={editForm.nom ?? ""}
                      onChange={handleEditChange}
                      className="px-2 py-1 rounded bg-gray-700 text-white"
                    />
                  </td>
                  <td className="py-2 px-4">
                    <input
                      type="number"
                      name="nbHeures"
                      value={editForm.nbHeures ?? ""}
                      onChange={handleEditChange}
                      className="px-2 py-1 rounded bg-gray-700 text-white"
                    />
                  </td>
                  <td className="py-2 px-4">
                    <input
                      type="number"
                      name="tauxHoraire"
                      value={editForm.tauxHoraire ?? ""}
                      onChange={handleEditChange}
                      className="px-2 py-1 rounded bg-gray-700 text-white"
                    />
                  </td>
                  <td className="py-2 px-4">{ens.salaire}</td>
                  <td className="py-2 px-4 flex gap-2 justify-center">
                    <button
                      onClick={handleEditSubmit}
                      className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded text-white"
                    >
                      Enregistrer
                    </button>
                    <button
                      onClick={handleCancel}
                      className="bg-gray-500 hover:bg-gray-600 px-3 py-1 rounded text-white"
                    >
                      Annuler
                    </button>
                  </td>
                </tr>
              ) : (
                <tr key={ens.numEns} className="hover:bg-gray-700">
                  <td className="py-2 px-4">{ens.nom}</td>
                  <td className="py-2 px-4">{ens.nbHeures}</td>
                  <td className="py-2 px-4">{ens.tauxHoraire}</td>
                  <td className="py-2 px-4">{ens.salaire}</td>
                  <td className="py-2 px-4 flex gap-2 justify-center">
                    <button
                      onClick={() => handleEdit(idx)}
                      className="bg-yellow-500 hover:bg-yellow-600 px-3 py-1 rounded text-white"
                    >
                      Modifier
                    </button>
                    <button
                      onClick={() => handleDelete(ens.numEns)}
                      className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-white"
                    >
                      Supprimer
                    </button>
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>
      {message && (
        <div
          className={`mt-6 px-4 py-2 rounded text-center ${
            success ? "bg-green-600" : "bg-red-600"
          }`}
        >
          {message}
        </div>
      )}
    </div>
  );
}