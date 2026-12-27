import { FaPaintbrush, FaDesktop, FaDatabase, FaBriefcase, FaBullhorn, FaCamera, FaFilm, FaChartLine } from "react-icons/fa6";

const categories = [
  { name: "Design", Icon: FaPaintbrush, color: "bg-teal-100 text-teal-500" },
  { name: "Development", Icon: FaDesktop, color: "bg-indigo-100 text-indigo-500" },
  { name: "Data", Icon: FaDatabase, color: "bg-blue-100 text-blue-400" },
  { name: "Business", Icon: FaBriefcase, color: "bg-emerald-100 text-emerald-500" },
  { name: "Marketing", Icon: FaBullhorn, color: "bg-orange-100 text-orange-400" },
  { name: "Photography", Icon: FaCamera, color: "bg-red-100 text-red-400" },
  { name: "Acting", Icon: FaFilm, color: "bg-gray-200 text-gray-600" },
  { name: "Finance", Icon: FaChartLine, color: "bg-cyan-100 text-cyan-500" },
];

const CategorySection = () => (
  <section className="px-4 py-12 md:px-8">
    <div className="mx-auto max-w-6xl">
      <h2 className="text-2xl font-semibold text-[#252641]">Choose your favourite course from top categories</h2>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map(({ name, Icon, color }) => (
          <div key={name} className="rounded-2xl bg-white p-6 text-center shadow-lg">
            <div className={`mx-auto flex h-14 w-14 items-center justify-center rounded-lg text-xl ${color}`}>
              <Icon aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-lg font-semibold">{name}</h3>
            <p className="mt-3 text-sm text-[#696984]">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default CategorySection;