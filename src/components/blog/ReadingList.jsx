import uiuxImage from "../../assets/UIUX.png";
import reactImage from "../../assets/react.png";
import phpImage from "../../assets/php.png";
import javascriptImage from "../../assets/javascript.png";

const topics = [
  { title: "UX/UI", image: uiuxImage },
  { title: "React", image: reactImage },
  { title: "PHP", image: phpImage },
  { title: "JavaScript", image: javascriptImage },
];

const ReadingList = () => {
  return (
    <section className="px-4 py-12 md:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-2xl font-bold text-[#252641]">Reading blog list</h2>

        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-10">
          {topics.map(({ title, image }) => (
            <div key={title} className="relative">
              <img
                src={image}
                alt=""
                className="aspect-square w-full rounded-2xl object-cover"
              />
              <span className="absolute bottom-4 left-4 right-4 rounded-lg bg-white/70 py-2 text-center font-semibold text-[#252641] md:left-8 md:right-8">
                {title}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReadingList;