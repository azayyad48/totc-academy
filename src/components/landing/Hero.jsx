import heroImage from "../../assets/teenage-girl.png";

const Hero = () => {
  return (
    <section className="w-full overflow-hidden rounded-b-[50%_8%] bg-[#49BBBD] px-4 pt-10 text-white md:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-8 md:grid-cols-2">
        {/* Text */}
        <div className="text-center md:text-left">
          <h1 className="text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
            <span className="text-[#F48C06]">Studying</span> Online is now much
            easier
          </h1>

          <p className="mx-auto mt-6 max-w-md text-lg md:mx-0">
            TOTC is an interesting platform that will teach you in a more
            interactive way
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 md:justify-start">
            <button
              type="button"
              className="rounded-full bg-white/30 px-8 py-3 font-medium hover:bg-white/40"
            >
              Join for free
            </button>

            <button type="button" className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#23BDEE] shadow-lg"
              >
                ▶
              </span>
              Watch how it works
            </button>
          </div>
        </div>

        {/* Image */}
        <div className="flex justify-center self-end">
          <img
            src={heroImage}
            alt="Student holding books"
            className="w-full max-w-md lg:max-w-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
