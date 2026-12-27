import { useState } from "react";
import { FaArrowRight, FaChevronRight, FaStar } from "react-icons/fa6";
import testimonialImage from "../../assets/testimonial.png";

const testimonials = [
  {
    quote:
      "Thank you so much for your help. It's exactly what I've been looking for. You won't regret it. It really saves me time and effort. TOTC is exactly what our business has been lacking.",
    name: "Gloria Rose",
    reviews: "12 reviews at Yelp",
  },
];

const Testimonials = () => {
  const [index, setIndex] = useState(0);
  const { quote, name, reviews } = testimonials[index];

  return (
    <section className="overflow-hidden px-4 py-16 md:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        {/* Text */}
        <div>
          <p className="text-sm font-semibold tracking-widest text-[#9DCCFF]">
            TESTIMONIAL
          </p>
          <h2 className="mt-3 text-3xl font-bold text-[#2F327D]">
            What They Say?
          </h2>
          <div className="mt-6 max-w-md space-y-4 leading-8 text-[#696984]">
            <p>
              TOTC has got more than 100k positive ratings from our users around
              the world.
            </p>
            <p>
              Some of the students and teachers were greatly helped by TOTC.
            </p>
            <p>Are you too? Please give your assessment.</p>
          </div>
          <button
            type="button"
            className="mt-8 flex items-center gap-3 rounded-full border border-[#49BBBD] px-6 py-3 text-[#49BBBD]"
          >
            Write your assessment <FaArrowRight aria-hidden="true" />
          </button>
        </div>

        {/* Image and quote */}
        <div>
          <div className="relative mx-auto max-w-sm">
            <img
              src={testimonialImage}
              alt="Smiling student holding books"
              className="w-full rounded-xl"
            />
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() => setIndex((index + 1) % testimonials.length)}
              className="absolute right-0 top-1/2 flex h-14 w-14 translate-x-1/2 items-center justify-center rounded-full bg-white text-[#49BBBD] shadow-lg"
            >
              <FaChevronRight />
            </button>
          </div>

          <figure className="relative mx-auto -mt-16 max-w-md rounded-xl border-l-8 border-[#F48C06] bg-white p-6 shadow-xl">
            <blockquote className="leading-7 text-[#5F5F7E]">
              “{quote}”
            </blockquote>
            <figcaption className="mt-4 flex items-end justify-between gap-4">
              <span className="font-semibold text-[#252641]">{name}</span>
              <span className="text-right text-xs text-[#696984]">
                <span className="flex justify-end text-[#F48C06]">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <FaStar key={n} />
                  ))}
                </span>
                {reviews}
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
