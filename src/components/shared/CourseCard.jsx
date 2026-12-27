import avatarImage from "../../assets/instructor.png";

const CourseCard = ({ image }) => {
  return (
    <article className="rounded-2xl bg-white p-4 shadow-lg">
      <img src={image} alt="" className="aspect-[4/3] w-full rounded-xl object-cover" />
      <div className="mt-3 flex justify-between text-xs text-[#696984]">
        <span>Design</span>
        <span>3 Month</span>
      </div>
      <h3 className="mt-2 font-semibold text-[#252641]">AWS Certified Solutions Architect</h3>
      <p className="mt-3 text-sm leading-6 text-[#696984]">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
      </p>
      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src={avatarImage} alt="" className="h-8 w-8 rounded-full object-cover" />
          <span className="text-sm font-medium">Lina</span>
        </div>
        <p>
          <s className="mr-2 text-sm text-gray-400">$100</s>
          <span className="font-bold text-[#49BBBD]">$80</span>
        </p>
      </div>
    </article>
  );
};

export default CourseCard;