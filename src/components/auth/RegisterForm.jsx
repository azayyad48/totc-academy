import { useNavigate } from "react-router-dom";
import FormInput from "./FormInput";
import PasswordInput from "./PasswordInput";

const RegisterForm = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/courses");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <FormInput label="Email Address" name="email" type="email" />
      <FormInput label="User name" name="username" type="text" />
      <PasswordInput minLength={8} />
      <button type="submit" className="ml-auto block rounded-full bg-[#49BBBD] px-20 py-3 text-white">
        Register
      </button>
    </form>
  );
};

export default RegisterForm;