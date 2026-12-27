import laptopImage from "../../assets/laptop.png";

const BlogHero = () => {
  return (
    <section className="bg-[#EBF5FF] px-4 py-12 md:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        {/* Text */}
        <div>
          <p className="text-lg text-[#252641]">
            By Themadbrains in{" "}
            <span className="font-semibold text-[#49BBBD]">inspiration</span>
          </p>

          <h1 className="mt-4 max-w-md text-3xl font-bold leading-snug text-[#2F327D] md:text-4xl">
            Why Swift UI Should Be on the Radar of Every Mobile Developer
          </h1>

          <p className="mt-4 max-w-md leading-8 text-[#696984]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempos Lorem ipsum dolor sit amet, consectetur adipiscing
            elit, sed do eiusmod tempor
          </p>

          <button
            type="button"
            className="mt-6 rounded-lg bg-[#49BBBD] px-8 py-3 text-sm font-semibold text-white hover:bg-[#3AA9AB]"
          >
            Start learning now
          </button>
        </div>

        {/* Image */}
        <img
          src={laptopImage}
          alt="Laptop showing an online class beside a cup of coffee"
          className="w-full rounded-2xl"
        />
      </div>
    </section>
  );
};

export default BlogHero;