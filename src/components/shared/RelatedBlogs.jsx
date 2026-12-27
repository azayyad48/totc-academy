import { useState } from "react";
import { FaChevronLeft, FaChevronRight, FaEye } from "react-icons/fa6";
import teacherImage from "../../assets/instructor.png";
import laptopImage from "../../assets/laptop.png";
import avatarImage from "../../assets/instructor.png";

const images = [teacherImage, laptopImage, teacherImage, laptopImage];

const RelatedBlogs = () => {
  const [start, setStart] = useState(0);
  const arrow = "flex h-9 w-9 items-center justify-center rounded bg-[#49BBBD] text-white disabled:opacity-50";

  return (
    <section className="bg-[#EBF5FF] px-4 py-12 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-[#252641]">Related Blog</h2>
          <a href="#" className="font-semibold text-[#49BBBD]">See all</a>
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {images.slice(start, start + 2).map((image, i) => (
            <article key={start + i} className="rounded-2xl bg-white p-6 shadow-lg">
              <img src={image} alt="" className="aspect-video w-full rounded-xl object-cover" />
              <h3 className="mt-4 text-lg font-semibold text-[#252641]">
                Class adds $30 million to its balance sheet for a Zoom-friendly edtech solution
              </h3>
              <div className="mt-4 flex items-center gap-3">
                <img src={avatarImage} alt="" className="h-10 w-10 rounded-full object-cover" />
                <span className="text-sm font-medium">Lina</span>
              </div>
              <p className="mt-4 text-sm leading-7 text-[#696984]">
                Class, launched less than a year ago by Blackboard co-founder Michael Chasen, integrates exclusively...
              </p>
              <div className="mt-6 flex items-center justify-between text-sm text-[#696984]">
                <a href="#" className="underline">Read more</a>
                <span className="flex items-center gap-2">
                  <FaEye className="text-[#49BBBD]" aria-label="Views" /> 251,232
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex justify-end gap-3">
          <button type="button" aria-label="Previous" className={arrow} disabled={start === 0} onClick={() => setStart(start - 2)}>
            <FaChevronLeft />
          </button>
          <button type="button" aria-label="Next" className={arrow} disabled={start + 2 >= images.length} onClick={() => setStart(start + 2)}>
            <FaChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default RelatedBlogs;