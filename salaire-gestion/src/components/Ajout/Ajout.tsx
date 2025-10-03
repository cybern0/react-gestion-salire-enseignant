import { useState } from "react";

export default function Ajout() {
  const [form, setForm] = useState({
    numEns: "",
    nom: "",
    nbHeures: "",
    tauxhoraire: "",
  });
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState<boolean | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setSuccess(null);
    try {
      const res = await fetch("http://localhost:3000/enseignants", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          numEns: form.numEns,
          nom: form.nom,
          nbHeures: Number(form.nbHeures),
          tauxhoraire: Number(form.tauxhoraire),
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setSuccess(true);
        setMessage(data.message || "Insertion réussie");
        setForm({ numEns: "", nom: "", nbHeures: "", tauxhoraire: "" });
      } else {
        setSuccess(false);
        setMessage(data.message || "Insertion échouée");
      }
    } catch {
      setSuccess(false);
      setMessage("Erreur de connexion au serveur");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-800 p-8 rounded shadow-md w-full max-w-md"
    >
      <h2 className="text-2xl font-bold mb-6 text-center">
        Ajout Enseignant
      </h2>
      <div className="mb-4">
        <label className="block mb-1" htmlFor="numEns">
          Numéro Enseignant
        </label>
        <input
          type="text"
          id="numEns"
          name="numEns"
          value={form.numEns}
          onChange={handleChange}
          required
          className="w-full px-3 py-2 rounded bg-gray-700 text-white"
        />
      </div>
      <div className="mb-4">
        <label className="block mb-1" htmlFor="nom">
          Nom
        </label>
        <input
          type="text"
          id="nom"
          name="nom"
          value={form.nom}
          onChange={handleChange}
          required
          className="w-full px-3 py-2 rounded bg-gray-700 text-white"
        />
      </div>
      <div className="mb-4">
        <label className="block mb-1" htmlFor="nbHeures">
          Nombre d'heures
        </label>
        <input
          type="number"
          id="nbHeures"
          name="nbHeures"
          value={form.nbHeures}
          onChange={handleChange}
          required
          min={0}
          className="w-full px-3 py-2 rounded bg-gray-700 text-white"
        />
      </div>
      <div className="mb-6">
        <label className="block mb-1" htmlFor="tauxhoraire">
          Taux horaire
        </label>
        <input
          type="number"
          id="tauxhoraire"
          name="tauxhoraire"
          value={form.tauxhoraire}
          onChange={handleChange}
          required
          min={0}
          className="w-full px-3 py-2 rounded bg-gray-700 text-white"
        />
      </div>
      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded"
      >
        Ajouter
      </button>
      {message && (
        <div
          className={`mt-6 px-4 py-2 rounded text-center ${
            success ? "bg-green-600" : "bg-red-600"
          }`}
        >
          {message}
        </div>
      )}
    </form>
  );
}