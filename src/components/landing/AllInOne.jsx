import { FaFileInvoice, FaCalendarDays, FaUsers } from "react-icons/fa6";

const cards = [
  {
    title: "Online Billing, Invoicing, & Contracts",
    text: "Simple and secure control of your organization's financial and legal transactions. Send customized invoices and contracts.",
    Icon: FaFileInvoice,
    color: "bg-[#5B72EE]",
  },
  {
    title: "Easy Scheduling & Attendance Tracking",
    text: "Schedule and reserve classrooms at one campus or multiple campuses. Keep detailed records of student attendance.",
    Icon: FaCalendarDays,
    color: "bg-[#00CBB8]",
  },
  {
    title: "Customer Tracking",
    text: "Automate and track emails to individuals or groups. TOTC's built-in system helps organize your organization.",
    Icon: FaUsers,
    color: "bg-[#29B9E7]",
  },
];

const AllInOne = () => {
  return (
    <section className="px-4 py-16 md:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Intro */}
        <div className="text-center">
          <h2 className="text-3xl font-semibold text-[#2F327D]">
            All-In-One <span className="text-[#49BBBD]">Cloud Software.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-8 text-[#696984]">
            TOTC is one powerful online software suite that combines all the
            tools needed to run a successful school or office.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-20 grid gap-16 md:grid-cols-3 md:gap-8">
          {cards.map(({ title, text, Icon, color }) => (
            <div
              key={title}
              className="relative rounded-2xl bg-white px-6 pb-10 pt-16 text-center shadow-[0_10px_40px_rgba(47,50,125,0.1)]"
            >
              {/* Floating icon */}
              <div
                className={`absolute left-1/2 top-0 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-2xl text-white ${color}`}
              >
                <Icon aria-hidden="true" />
              </div>

              <h3 className="text-xl font-semibold text-[#2F327D]">{title}</h3>
              <p className="mt-4 text-sm leading-7 text-[#696984]">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AllInOne;