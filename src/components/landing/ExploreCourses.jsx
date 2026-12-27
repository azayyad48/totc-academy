import { FaArrowRight, FaStar } from "react-icons/fa6";
import course1 from "../../assets/course-1.png";
import course2 from "../../assets/course-2.png";
import course3 from "../../assets/course-3.png";

const spines = [
  "bg-[#FF7A00]", "bg-[#FA7C6B]", "bg-[#B4541A]", "bg-[#F5B301]",
  "bg-[#C77DFF]", "bg-[#0DA2F2]", "bg-[#5FCF9A]",
];

// position = where the open card sits among the spines
const rows = [
  { title: "Lorem Ipsum", image: course1, position: 7 },
  { title: "Quisque a Consequat", image: course2, position: 4 },
  { title: "Aenean Facilisis", image: course3, position: 0 },
];

const CourseCard = ({ image }) => (
  <article className="flex w-80 shrink-0 gap-3 rounded-2xl border-2 border-[#49BBBD] bg-white p-3">
    <img src={image} alt="" className="w-28 rounded-xl object-cover" />
    <div>
      <h4 className="font-semibold text-[#252641]">Integer id Orc Sed Ante Tincidunt</h4>
      <p className="mt-2 text-xs text-[#696984]">
        Cras convallis lacus orci, tristique tincidunt magna fringilla at faucibus vel.
      </p>
      <div className="mt-3 flex items-center justify-between">
        <div className="flex text-[#F5B301]" role="img" aria-label="5 out of 5 stars">
          {[1, 2, 3, 4, 5].map((n) => <FaStar key={n} />)}
        </div>
        <span className="font-semibold">$450</span>
      </div>
      <button type="button" className="mt-3 w-full rounded border border-[#49BBBD] py-1 text-sm font-semibold text-[#49BBBD]">
        EXPLORE
      </button>
    </div>
  </article>
);

const Spine = ({ color }) => (
  <div className={`flex w-12 shrink-0 items-center justify-center rounded-xl text-sm text-white ${color}`}>
    <span className="rotate-180 [writing-mode:vertical-rl]">Ut Sed Eros</span>
  </div>
);

const ExploreCourses = () => {
  return (
    <section className="bg-[#F0F7FF] px-4 py-16 md:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-semibold text-[#252641]">Explore Course</h2>
        <p className="mt-2 text-[#696984]">Ut sed eros finibus, placerat orci id, dapibus.</p>

        {rows.map(({ title, image, position }) => (
          <div key={title} className="mt-10">
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-semibold text-[#252641]">{title}</h3>
              <a href="#" className="flex items-center gap-2 text-sm font-semibold text-[#49BBBD]">
                SEE ALL <FaArrowRight aria-hidden="true" />
              </a>
            </div>

            <div className="mt-4 flex gap-3 overflow-x-auto pb-4">
              {spines.slice(0, position).map((color) => <Spine key={color} color={color} />)}
              <CourseCard image={image} />
              {spines.slice(position).map((color) => <Spine key={color} color={color} />)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ExploreCourses;