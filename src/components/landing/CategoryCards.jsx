import instructorsImage from "../../assets/instructor.png";
import studentsImage from "../../assets/students.png";

const cards = [
  {
    title: "FOR INSTRUCTORS",
    buttonText: "Start a class today",
    image: instructorsImage,
    buttonStyle: "border-2 border-white hover:bg-white/20",
  },
  {
    title: "FOR STUDENTS",
    buttonText: "Enter access code",
    image: studentsImage,
    buttonStyle: "bg-[#23BDEE] hover:bg-[#1CA9D6]",
  },
];

const CategoryCards = () => {
  return (
    <section className="px-4 py-16 md:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Intro */}
        <div className="text-center">
          <h2 className="text-3xl font-semibold text-[#2F327D]">
            What is <span className="text-[#49BBBD]">TOTC?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-3xl leading-8 text-[#696984]">
            TOTC is a platform that allows educators to create online classes
            whereby they can store the course materials online; manage
            assignments, quizzes and exams; monitor due dates; grade results and
            provide students with feedback all in one place.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-12 grid gap-8 md:grid-cols-2 md:gap-12">
          {cards.map((card) => (
            <div
              key={card.title}
              className="relative aspect-[3/2] overflow-hidden rounded-2xl"
            >
              <img
                src={card.image}
                alt=""
                className="h-full w-full object-cover"
              />

              {/* Dark layer */}
              <div className="absolute inset-0 bg-black/40" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-4 text-center text-white">
                <h3 className="text-2xl font-semibold">{card.title}</h3>
                <button
                  type="button"
                  className={`rounded-full px-8 py-3 font-medium ${card.buttonStyle}`}
                >
                  {card.buttonText}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryCards;