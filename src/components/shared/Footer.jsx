import logo from "../../assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-[#252641] px-4 py-12 text-center text-[#B2B3CF]">
      <div className="flex items-center justify-center gap-8">
        <img src={logo} alt="TOTC" className="w-24" />
        <p className="border-l border-[#626381] pl-8 text-left font-semibold text-white">
          Virtual Class<br />for Zoom
        </p>
      </div>

      <p className="mt-10 text-lg">Subscribe to get our Newsletter</p>
      <form onSubmit={(e) => e.preventDefault()} className="mt-4 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <input type="email" required placeholder="Your Email" aria-label="Your email" className="w-full max-w-xs rounded-full border border-[#83839A] bg-transparent px-6 py-3 text-white" />
        <button type="submit" className="rounded-full bg-[#49BBBD] px-7 py-3 font-medium text-white">Subscribe</button>
      </form>

      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <a href="#">Careers</a><span>|</span>
        <a href="#">Privacy Policy</a><span>|</span>
        <a href="#">Terms &amp; Conditions</a>
      </div>
      <p className="mt-3 text-sm">© 2021 Class Technologies Inc.</p>
    </footer>
  );
};

export default Footer;