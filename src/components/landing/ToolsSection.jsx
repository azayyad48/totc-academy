import teenageImage from "../../assets/teenage-girl.png";

const ToolsSection = () => {
  return (
    <section className="overflow-hidden px-4 py-16 md:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        {/* Text */}
        <div>
          <h3 className="text-3xl font-semibold leading-snug text-[#2F327D]">
            <span className="text-[#00CBB8]">Tools</span> For Teachers
            <br />
            And Learners
          </h3>

          <p className="mt-6 max-w-md leading-8 text-[#696984]">
            Class has a dynamic set of teaching tools built to be deployed and
            used during class. Teachers can hand out assignments in real-time
            for students to complete and submit.
          </p>
        </div>

        {/* Image */}
        <div className="flex justify-center">
          <img
            src={teenageImage}
            alt="Student holding books"
            className="w-full max-w-sm"
          />
        </div>
      </div>
    </section>
  );
};

export default ToolsSection;