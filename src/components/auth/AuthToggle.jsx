import { NavLink } from "react-router-dom";

const linkStyle = ({ isActive }) =>
  `w-36 rounded-full py-2 text-center font-medium text-white ${isActive ? "bg-[#49BBBD]" : ""}`;

const AuthToggle = () => (
  <div className="mx-auto flex w-fit rounded-full bg-[#49BBBD]/60 p-2">
    <NavLink to="/login" className={linkStyle}>Login</NavLink>
    <NavLink to="/register" className={linkStyle}>Register</NavLink>
  </div>
);

export default AuthToggle;