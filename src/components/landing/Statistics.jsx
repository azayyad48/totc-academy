const stats = [
  { value: "15K+", label: "Students" },
  { value: "75%", label: "Total success" },
  { value: "35", label: "Main questions" },
  { value: "26", label: "Chief experts" },
  { value: "16", label: "Years of experience" },
];

const Statistics = () => {
  return (
    <section className="px-4 py-16 md:px-8">
      <div className="mx-auto max-w-6xl text-center">
        <h2 className="text-3xl font-semibold text-[#252641]">Our Success</h2>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#696984]">
          Ornare id fames interdum porttitor nulla turpis etiam. Diam vitae
          sollicitudin at nec nam et pharetra gravida. Adipiscing a quis
          ultrices eu ornare tristique vel nisl orci.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-8 md:grid-cols-5">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="last:col-span-2 md:last:col-span-1"
            >
              <p className="text-5xl font-light text-[#49BBBD] md:text-6xl">
                {stat.value}
              </p>
              <p className="mt-2 font-medium text-[#252641]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;
