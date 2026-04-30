// src/components/Navbar.jsx

import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const goToSection = (sectionId) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
      return;
    }

    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 z-[100] flex w-full items-center justify-between border-b border-[#222] bg-[#0a0a0a] px-[60px] py-6 max-md:px-5 max-md:py-4">
      <div className="tracking-[6px] text-white">
        <Link to="/">
          <img src={logo} alt="Spira" className="h-10 max-md:h-7 " />
        </Link>
      </div>

      <ul className="flex list-none gap-9 max-md:gap-4">
        <li>
          <NavLink className="nav-link" to="/">
            Home
          </NavLink>
        </li>
        <li>
          <button className="nav-link" onClick={() => goToSection("releases")}>
            Releases
          </button>
        </li>
        <li>
          <button className="nav-link" onClick={() => goToSection("podcasts")}>
            Podcasts
          </button>
        </li>
        <li>
          <NavLink className="nav-link" to="/about">
            About
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}