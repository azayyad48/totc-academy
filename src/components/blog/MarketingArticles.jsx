import CourseCard from "../shared/CourseCard";
import studentImage from "../../assets/students.png";
import uiuxImage from "../../assets/UIUX.png";
import laptopImage from "../../assets/laptop.png";
import catImage from "../../assets/teenage-girl.png";

const images = [studentImage, uiuxImage, laptopImage, catImage];

const MarketingArticles = () => {
  return (
    <section className="px-4 py-12 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-[#252641]">Marketing Articles</h2>
          <a href="#" className="font-semibold text-[#49BBBD]">See all</a>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {images.map((image) => (
            <CourseCard key={image} image={image} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MarketingArticles;