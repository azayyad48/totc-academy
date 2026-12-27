import teacherStudentImage from "../../assets/teacher-and-students.png";

const AudienceSection = () => {
  return (
    <section className="overflow-hidden px-4 py-16 md:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2">
        {/* Text */}
        <div className="relative isolate">
          <span
            aria-hidden="true"
            className="absolute -left-4 -top-4 -z-10 h-14 w-14 rounded-full bg-[#33EFA0]"
          />

          <h2 className="text-3xl font-bold leading-snug text-[#2F327D]">
            Everything you can do in a physical classroom,{" "}
            <span className="text-[#00CBB8]">you can do with TOTC</span>
          </h2>

          <p className="mt-6 leading-8 text-[#696984]">
            TOTC’s school management software helps traditional and online
            schools manage scheduling, attendance, payments and virtual
            classrooms all in one secure cloud-based system.
          </p>

          <a href="#" className="mt-6 inline-block text-[#696984] underline">
            Learn more
          </a>

          <span
            aria-hidden="true"
            className="absolute -right-6 top-1/2 h-4 w-4 rounded-full bg-[#33EFA0]"
          />
        </div>

        {/* Image */}
        <div className="relative isolate">
          <div
            aria-hidden="true"
            className="absolute -left-3 -top-3 -z-10 h-20 w-20 rounded-2xl bg-[#23BDEE]"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-3 -right-3 -z-10 h-32 w-32 rounded-2xl bg-[#33EFA0]"
          />

          <img
            src={teacherStudentImage}
            alt="Teacher presenting to students with laptops"
            className="w-full rounded-2xl"
          />

          <button
            type="button"
            aria-label="Play video"
            className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#23BDEE] shadow-lg"
          >
            ▶
          </button>
        </div>
      </div>
    </section>
  );
};

export default AudienceSection;