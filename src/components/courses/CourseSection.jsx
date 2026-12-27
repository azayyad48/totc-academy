import CourseCard from "../shared/CourseCard";
import ScrollRow from "../shared/ScrollRow";
import studentImage from "../../assets/students.png";
import laptopImage from "../../assets/laptop.png";

const images = [studentImage, laptopImage, studentImage, laptopImage];

const CourseSection = ({ title, tinted = false, slider = false }) => {
  const cards = images.map((image, index) => <CourseCard key={index} image={image} />);

  return (
    <section className={`px-4 py-12 md:px-8 ${tinted ? "bg-[#EBF5FF]" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-2xl font-semibold text-[#252641]">{title}</h2>
          <a href="#" className="shrink-0 font-semibold text-[#49BBBD]">See all</a>
        </div>
        {slider ? (
          <ScrollRow>{cards}</ScrollRow>
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{cards}</div>
        )}
      </div>
    </section>
  );
};

export default CourseSection;