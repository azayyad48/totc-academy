import ScrollRow from "../shared/ScrollRow";
import laptopImage from "../../assets/laptop.png";
import designImage from "../../assets/UIUX.png";
import codeImage from "../../assets/javascript.png";
import avatarImage from "../../assets/instructor.png";

const lessons = [laptopImage, designImage, codeImage];

const WelcomeSection = () => (
  <section className="bg-[#EBF5FF] px-4 py-10 md:px-8">
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-semibold text-[#252641]">Welcome back, ready for your next lesson?</h1>
        <a href="#" className="font-semibold text-[#49BBBD]">View history</a>
      </div>

      <ScrollRow>
        {lessons.map((image, index) => (
          <article key={index} className="!w-80 rounded-2xl bg-white p-4 shadow-lg">
            <img src={image} alt="" className="aspect-video w-full rounded-xl object-cover" />
            <h2 className="mt-3 font-medium text-[#252641]">AWS Certified Solutions Architect</h2>
            <div className="mt-3 flex items-center gap-2 text-sm">
              <img src={avatarImage} alt="" className="h-8 w-8 rounded-full object-cover" />
              Lina
            </div>
            <progress value="5" max="7" className="mt-4 h-1 w-full accent-[#49BBBD]" />
            <p className="text-right text-xs text-[#696984]">Lesson 5 of 7</p>
          </article>
        ))}
      </ScrollRow>
    </div>
  </section>
);

export default WelcomeSection;