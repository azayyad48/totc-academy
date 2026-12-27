import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logoWhite from "../../assets/logo.png";
import logoDark from "../../assets/logo.png";

const navLinks = [
  { name: "Home", to: "/" },
  { name: "Courses", to: "/courses" },
  { name: "Careers", to: "/careers" },
  { name: "Blog", to: "/blog" },
  { name: "About Us", to: "/about" },
];

const Navbar = ({ isLoggedIn = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  const textColor = isLoggedIn ? "text-[#696984]" : "text-white";

  const links = navLinks.map((link) => (
    <NavLink
      key={link.name}
      to={link.to}
      onClick={close}
      className={({ isActive }) =>
        `transition hover:opacity-70 ${isActive ? "font-semibold" : ""}`
      }
    >
      {link.name}
    </NavLink>
  ));

  const account = isLoggedIn ? (
    <div className="flex items-center gap-3">
      <img src="https://i.pravatar.cc/100" alt="" className="h-10 w-10 rounded-full object-cover" />
      <span>Zayyad</span>
    </div>
  ) : (
    <div className="flex items-center gap-3">
      <Link to="/register" onClick={close} className="rounded-full bg-white px-7 py-2 font-medium text-[#252641]">
        Login
      </Link>
      <Link to="/register" onClick={close} className="rounded-full bg-white/30 px-7 py-2 font-medium text-white">
        Sign Up
      </Link>
    </div>
  );

  return (
    <nav
      className={`relative flex items-center justify-between px-6 py-5 md:px-16 lg:px-24 ${textColor} ${
        isLoggedIn ? "bg-white" : "bg-[#49BBBD]"
      }`}
    >
      <Link to="/" onClick={close}>
        <img src={isLoggedIn ? logoDark : logoWhite} alt="TOTC" className="w-20" />
      </Link>

      {/* Desktop */}
      <div className="hidden items-center gap-8 lg:flex">{links}</div>
      <div className="hidden lg:block">{account}</div>

      {/* Mobile button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="text-3xl lg:hidden"
        aria-label="Toggle navigation"
        aria-expanded={isOpen}
      >
        {isOpen ? "✕" : "☰"}
      </button>

      {/* Mobile menu */}
      {isOpen && (
        <div
          className={`absolute left-0 top-full z-50 flex w-full flex-col gap-5 px-6 py-6 lg:hidden ${
            isLoggedIn ? "bg-white shadow-lg" : "bg-[#252641]"
          }`}
        >
          {links}
          {account}
        </div>
      )}
    </nav>
  );
};

export default Navbar;