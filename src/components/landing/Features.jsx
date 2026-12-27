import { FaTableCellsLarge, FaUserGroup, FaUsers } from "react-icons/fa6";
import videoCallImage from "../../assets/video-call.png";

const points = [
  {
    Icon: FaTableCellsLarge,
    text: "Teachers don’t get lost in the grid view and have a dedicated Podium space.",
  },
  {
    Icon: FaUserGroup,
    text: "TA’s and presenters can be moved to the front of the class.",
  },
  {
    Icon: FaUsers,
    text: "Teachers can easily see all students and class data at one time.",
  },
];

const Features = () => {
  return (
    <section className="px-4 py-16 md:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Intro */}
        <div className="text-center">
          <h2 className="text-3xl font-semibold text-[#2F327D]">
            Our <span className="text-[#00CBB8]">Features</span>
          </h2>
          <p className="mt-4 text-[#696984]">
            This very extraordinary feature can make learning activities more
            efficient
          </p>
        </div>

        {/* Image and text */}
        <div className="mt-12 grid items-center gap-12 md:grid-cols-2">
          <img
            src={videoCallImage}
            alt="Video class with participants and call controls"
            className="w-full"
          />

          <div>
            <h3 className="text-3xl font-semibold leading-snug text-[#2F327D]">
              A <span className="text-[#00CBB8]">user interface</span> designed
              for the classroom
            </h3>

            <ul className="mt-8 space-y-6">
              {points.map(({ Icon, text }) => (
                <li key={text} className="flex items-center gap-5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-[#5B72EE] shadow-lg">
                    <Icon aria-hidden="true" />
                  </span>
                  <p className="leading-7 text-[#696984]">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;