import { NavLink, Outlet } from "react-router-dom";

export default function Layout() {

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <nav className="flex justify-center gap-8 py-6 bg-gray-800 shadow-lg">
        <NavLink
          to="/ajout"
          className={({ isActive }) =>
            isActive
              ? "text-blue-400 font-bold border-b-2 border-blue-400 pb-1"
              : "hover:text-blue-300"
          }
        >
          Ajout
        </NavLink>
        <NavLink
          to="/listage"
          className={({ isActive }) =>
            isActive
              ? "text-blue-400 font-bold border-b-2 border-blue-400 pb-1"
              : "hover:text-blue-300"
          }
        >
          Listage et mise à jour
        </NavLink>
        <NavLink
          to="/bilan"
          className={({ isActive }) =>
            isActive
              ? "text-blue-400 font-bold border-b-2 border-blue-400 pb-1"
              : "hover:text-blue-300"
          }
        >
          Bilan et graph
        </NavLink>
      </nav>
      <main className="flex-1 flex flex-col items-center justify-start py-8">
        <Outlet />
      </main>
    </div>
  );
}