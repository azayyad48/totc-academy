import gradebookImage from "../../assets/gradebook.png";

const ClassManagementSection = () => {
  return (
    <section className="overflow-hidden px-4 py-16 md:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        {/* Text */}
        <div>
          <h3 className="text-3xl font-semibold leading-snug text-[#2F327D]">
            <span className="text-[#00CBB8]">Class Management</span>
            <br />
            Tools for Educators
          </h3>
          <p className="mt-6 max-w-md leading-8 text-[#696984]">
            Class provides tools to help run and manage the class such as Class
            Roster, Attendance, and more. With the Gradebook, teachers can
            review and grade tests and quizzes in real-time.
          </p>
        </div>

        {/* Image */}
        <div className="flex justify-center">
          <img
            src={gradebookImage}
            alt="Gradebook showing student scores and an export button"
            className="w-full max-w-md"
          />
        </div>
      </div>
    </section>
  );
};

export default ClassManagementSection;
