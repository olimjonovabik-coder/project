import { Link, NavLink } from "react-router-dom";
const Navbar = () => {
  return (
    <nav className="w-full bg-slate-900 border-b border-slate-700 shadow-md">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">

          
          <Link
            to="/"
            className="text-white text-xl font-semibold tracking-wide flex items-center gap-2"
          >
            🧑‍💼 EmployeeMS
          </Link>
          <ul className="flex items-center gap-6 text-slate-300 font-medium">

            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `px-3 py-1.5 rounded-md transition ${
                    isActive
                      ? "bg-slate-800 text-white"
                      : "hover:bg-slate-800 hover:text-white"
                  }`
                }
              >
                Dashboard
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/employees"
                className={({ isActive }) =>
                  `px-3 py-1.5 rounded-md transition ${
                    isActive
                      ? "bg-slate-800 text-white"
                      : "hover:bg-slate-800 hover:text-white"
                  }`
                }
              >
                Employees
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/Addstudents"
                className={({ isActive }) =>
                  `px-3 py-1.5 rounded-md transition ${
                    isActive
                      ? "bg-slate-800 text-white"
                      : "hover:bg-slate-800 hover:text-white"
                  }`
                }
              >
                Add Employee
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `px-3 py-1.5 rounded-md transition ${
                    isActive
                      ? "bg-slate-800 text-white"
                      : "hover:bg-slate-800 hover:text-white"
                  }`
                }
              >
                Reports
              </NavLink>
            </li>
          </ul>

          {/* Right Side */}
          <button className="bg-blue-600 px-4 py-1.5 rounded-md text-white hover:bg-blue-700 transition">
            Admin Panel
          </button>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
