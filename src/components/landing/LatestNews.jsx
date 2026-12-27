import mainImage from "../../assets/news-main.png";
import news1 from "../../assets/news-1.png";
import news2 from "../../assets/news-2.png";
import news3 from "../../assets/news-3.png";

const articles = [
  {
    title:
      "Class Technologies Inc. Closes $30 Million Series A Financing to Meet High Demand",
    text: "Class Technologies Inc., the company that created Class,...",
    image: news1,
  },
  {
    title:
      "Zoom’s earliest investors are betting millions on a better Zoom for schools",
    text: "Zoom was never created to be a consumer product. Nonetheless, the...",
    image: news2,
  },
  {
    title:
      "Former Blackboard CEO Raises $16M to Bring LMS Features to Zoom Classrooms",
    text: "This year, investors have reaped big financial returns from betting on Zoom...",
    image: news3,
  },
];

const Badge = () => (
  <span className="inline-block rounded-full bg-[#49BBBD] px-4 py-1 text-xs font-semibold text-white">
    NEWS
  </span>
);

const LatestNews = () => {
  return (
    <section className="px-4 py-16 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-3xl font-semibold text-[#2F327D]">
            Latest News and Resources
          </h2>
          <p className="mt-3 text-[#696984]">
            See the developments that have occurred to TOTC in the world
          </p>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <article>
            <img src={mainImage} alt="" className="w-full rounded-xl" />
            <div className="mt-4">
              <Badge />
            </div>
            <h3 className="mt-3 text-xl font-semibold text-[#252641]">
              Class adds $30 million to its balance sheet for a Zoom-friendly
              edtech solution
            </h3>
            <p className="mt-3 text-[#696984]">
              Class, launched less than a year ago by Blackboard co-founder
              Michael Chasen, integrates exclusively...
            </p>
            <a href="#" className="mt-3 inline-block text-[#696984] underline">
              Read more
            </a>
          </article>

          <div className="space-y-6">
            {articles.map(({ title, text, image }) => (
              <article key={title} className="flex flex-col gap-4 sm:flex-row">
                <div className="relative shrink-0 sm:w-44">
                  <img
                    src={image}
                    alt=""
                    className="h-full w-full rounded-xl object-cover"
                  />
                  <div className="absolute bottom-2 right-2">
                    <Badge />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-[#252641]">{title}</h3>
                  <p className="mt-2 text-sm text-[#696984]">{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LatestNews;
