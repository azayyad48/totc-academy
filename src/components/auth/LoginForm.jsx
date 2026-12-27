import { useNavigate } from "react-router-dom";
import FormInput from "./FormInput";
import PasswordInput from "./PasswordInput";

const LoginForm = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/courses");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <FormInput label="Email Address" name="email" type="email" />
      <PasswordInput />
      <button type="submit" className="ml-auto block rounded-full bg-[#49BBBD] px-20 py-3 text-white">
        Login
      </button>
    </form>
  );
};

export default LoginForm;