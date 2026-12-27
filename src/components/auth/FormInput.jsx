const FormInput = ({ label, ...props }) => (
  <label className="block">
    {label}
    <input
      required
      placeholder={`Enter your ${label}`}
      className="mt-2 w-full rounded-full border border-[#49BBBD] px-7 py-3 outline-none focus:ring-2 focus:ring-[#49BBBD]"
      {...props}
    />
  </label>
);

export default FormInput;