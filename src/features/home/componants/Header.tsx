import { NavLink } from "react-router";

export const Header = () => {
  return (
    <header className="border-b border-indigo-300 h-16 flex items-center px-8 bg-white shadow-md">
      {/* Left Nav Links */}
      <nav className="flex gap-8 flex-1">
        {["home", "about", "contact", "service"].map((path) => (
          <NavLink
            key={path}
            to={`/${path}`}
            className={({ isActive }) =>
              `text-indigo-700 hover:text-indigo-900 font-medium ${
                isActive ? "text-indigo-900 border-b-2 border-indigo-600" : ""
              }`
            }
          >
            {path.charAt(0).toUpperCase() + path.slice(1)}
          </NavLink>
        ))}
      </nav>

      {/* Right Auth Links */}
      <div className="flex gap-6">
        <NavLink
          to="/auth"
          className={({ isActive }) =>
            `text-indigo-700 hover:text-indigo-900 font-semibold ${
              isActive ? "text-indigo-900" : ""
            }`
          }
        >
          Login
        </NavLink>
        <NavLink
          to="/auth/signup"
          className={({ isActive }) =>
            `bg-indigo-600 text-white px-4 py-1 rounded hover:bg-indigo-700 font-semibold ${
              isActive ? "bg-indigo-700" : ""
            }`
          }
        >
          Signup
        </NavLink>
      </div>
    </header>
  );
};
