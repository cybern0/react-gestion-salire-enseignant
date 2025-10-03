import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

type BilanData = {
  minSalaire: number;
  maxSalaire: number;
  totalSalaire: number;
  enseignants: { nom: string; salaire: number }[];
};

export default function Bilan() {
  const [bilan, setBilan] = useState<BilanData | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:3000/bilan")
      .then((res) => res.json())
      .then((data) => setBilan(data))
      .catch(() => setMessage("Erreur de connexion au serveur"));
  }, []);

  return (
    <div className="w-full max-w-3xl mx-auto bg-gray-800 p-8 rounded shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center">Bilan des Salaires</h2>
      {message && (
        <div className="mb-4 bg-red-600 text-white px-4 py-2 rounded text-center">
          {message}
        </div>
      )}
      {bilan && (
        <>
          <div className="mb-6 flex flex-col md:flex-row justify-around gap-4 text-lg">
            <div>
              <span className="font-semibold">Salaire minimal :</span>{" "}
              {bilan.minSalaire} Ar
            </div>
            <div>
              <span className="font-semibold">Salaire maximal :</span>{" "}
              {bilan.maxSalaire} Ar
            </div>
            <div>
              <span className="font-semibold">Total salaires :</span>{" "}
              {bilan.totalSalaire} Ar
            </div>
          </div>
          <div className="bg-gray-900 p-4 rounded">
            <Bar
              data={{
                labels: bilan.enseignants.map((e) => e.nom),
                datasets: [
                  {
                    label: "Salaire (Ar)",
                    data: bilan.enseignants.map((e) => e.salaire),
                    backgroundColor: "rgba(59, 130, 246, 0.7)",
                  },
                ],
              }}
              options={{
                responsive: true,
                plugins: {
                  legend: { display: false },
                  title: { display: true, text: "Histogramme des salaires" },
                },
                scales: {
                  y: {
                    beginAtZero: true,
                    ticks: { color: "#fff" },
                  },
                  x: {
                    ticks: { color: "#fff" },
                  },
                },
              }}
            />
          </div>
        </>
      )}
    </div>
  );
}