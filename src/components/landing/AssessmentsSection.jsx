import trueImage from "../../assets/true-false.png";

const AssessmentsSection = () => {
  return (
    <section className="overflow-hidden px-4 py-16 md:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        {/* Image */}
        <div className="flex justify-center">
          <img
            src={trueImage}
            alt="True or false quiz question with a submitted answer"
            className="w-full max-w-sm"
          />
        </div>

        {/* Text */}
        <div>
          <h3 className="text-3xl font-semibold leading-snug text-[#2F327D]">
            Assessments,
            <br />
            <span className="text-[#00CBB8]">Quizzes</span>, Tests
          </h3>
          <p className="mt-6 max-w-md leading-8 text-[#696984]">
            Easily launch live assignments, quizzes, and tests. Student results
            are automatically entered in the online gradebook.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AssessmentsSection;
