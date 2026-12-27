import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import FormInput from "./FormInput";

const PasswordInput = (props) => {
  const [show, setShow] = useState(false);

  return (
    <div className="relative">
      <FormInput label="Password" name="password" type={show ? "text" : "password"} {...props} />
      <button
        type="button"
        onClick={() => setShow(!show)}
        aria-label={show ? "Hide password" : "Show password"}
        className="absolute bottom-4 right-6"
      >
        {show ? <FaEye /> : <FaEyeSlash />}
      </button>
    </div>
  );
};

export default PasswordInput;