import privateImage from "../../assets/private-discussion.png";

const DiscussionsSection = () => {
  return (
    <section className="overflow-hidden px-4 py-16 md:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        {/* Image */}
        <div className="flex justify-center">
          <img
            src={privateImage}
            alt="Private video discussion with an end discussion button"
            className="w-full max-w-md"
          />
        </div>

        {/* Text */}
        <div>
          <h3 className="text-3xl font-semibold leading-snug text-[#2F327D]">
            One-on-One
            <br />
            <span className="text-[#00CBB8]">Discussions</span>
          </h3>
          <p className="mt-6 max-w-md leading-8 text-[#696984]">
            Teachers and teacher assistants can talk with students privately
            without leaving the Zoom environment.
          </p>
        </div>
      </div>

      {/* Button */}
      <div className="mt-12 text-center">
        <button
          type="button"
          className="rounded-full border border-[#49BBBD] px-8 py-3 font-medium text-[#49BBBD] hover:bg-[#49BBBD] hover:text-white"
        >
          See more features
        </button>
      </div>
    </section>
  );
};

export default DiscussionsSection;
