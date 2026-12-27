import { useLocation } from "react-router-dom";
import AuthImage from "../components/auth/AuthImage";
import AuthToggle from "../components/auth/AuthToggle";
import LoginForm from "../components/auth/LoginForm";
import RegisterForm from "../components/auth/RegisterForm";

const Auth = () => {
  const { pathname } = useLocation();

  return (
    <main className="grid min-h-screen gap-12 p-6 md:grid-cols-2 md:p-10">
      <AuthImage />
      <div className="mx-auto w-full max-w-md self-center">
        <p className="mb-6 text-center">Welcome to TOTC!</p>
        <AuthToggle />
        <p className="my-10 text-[#5B5B5B]">
          {pathname === "/login" ? "Log in to continue your lessons." : "Create an account to start learning."}
        </p>
        {pathname === "/login" ? <LoginForm /> : <RegisterForm />}
      </div>
    </main>
  );
};

export default Auth;