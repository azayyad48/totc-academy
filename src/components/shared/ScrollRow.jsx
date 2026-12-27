import { useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";

const ScrollRow = ({ children }) => {
  const row = useRef(null);
  const scroll = (direction) =>
    row.current.scrollBy({ left: direction * row.current.clientWidth, behavior: "smooth" });
  const button = "flex h-9 w-9 items-center justify-center rounded bg-[#49BBBD] text-white";

  return (
    <>
      <div ref={row} className="flex snap-x gap-6 overflow-x-auto px-1 py-4 [&>*]:w-72 [&>*]:shrink-0 [&>*]:snap-start">
        {children}
      </div>
      <div className="mt-4 flex justify-end gap-3">
        <button type="button" aria-label="Scroll left" className={button} onClick={() => scroll(-1)}>
          <FaChevronLeft />
        </button>
        <button type="button" aria-label="Scroll right" className={button} onClick={() => scroll(1)}>
          <FaChevronRight />
        </button>
      </div>
    </>
  );
};

export default ScrollRow;