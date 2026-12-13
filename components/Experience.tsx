// components/Experience.tsx

type Role = { title: string; dates: string };

type Job = {
  company: string;
  roles: Role[]; // newest role first
  description: string;
  accent: {
    border: string;
    gradient: string;
    title: string;
  };
};

// Newest job first. To add a job later, copy one block and edit it.
const jobs: Job[] = [
  {
    company: "Pinaak Aerial Systems",
    roles: [{ title: "UAV Systems Engineer", dates: "Nov 2026 – Present" }],
    description:
      "Build, tune, integrate and flight-test VTOL, multirotor and fixed-wing UAVs for defence and survey applications, including flight-controller firmware work.",
    accent: {
      border: "border-sky-500/20",
      gradient: "from-sky-600/10",
      title: "text-sky-400",
    },
  },
  {
    company: "Droneacharya Aerial Innovations Ltd.",
    roles: [
      { title: "R&D Engineer", dates: "Jun 2026 – Nov 2026" },
      { title: "UAV Systems Intern", dates: "Jan 2026 – Jun 2026" },
    ],
    description:
      "Built and deployed 7\", 10\" and 15\" multi-role defence UAV platforms, including a 5 kg heavy-lift variant with ~30 min endurance. Developed a tethered drone for ~12 hrs of continuous flight, built and field-tested an agricultural spraying drone, and designed 3D-printed custom components.",
    accent: {
      border: "border-violet-500/20",
      gradient: "from-violet-600/10",
      title: "text-violet-400",
    },
  },
  {
    company: "Nasan Medical Electronics Pvt. Ltd.",
    roles: [{ title: "R&D Intern", dates: "Jan 2025 – Jul 2025" }],
    description:
      "Developed embedded and IoT prototypes, performed hardware debugging, built secure communication modules, and contributed to real-world electronics testing and validation for medical device applications.",
    accent: {
      border: "border-emerald-500/20",
      gradient: "from-emerald-600/10",
      title: "text-emerald-400",
    },
  },
  {
    company: "Team Vajra – RC Drone Club",
    roles: [{ title: "Team Captain", dates: "Nov 2022 – Jan 2026" }],
    description:
      "Led the team in building, tuning and testing high-performance UAVs, covering system integration, autonomous mission development and real-world flight testing for college competitions and R&D projects.",
    accent: {
      border: "border-blue-500/20",
      gradient: "from-blue-600/10",
      title: "text-blue-400",
    },
  },
];

export default function Experience() {
  return (
    <section id="experience" className="px-4 py-20">
      <div className="mx-auto max-w-5xl">

        <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-violet-400">
          Experience
        </h2>

        <p className="mt-3 text-3xl font-semibold text-gray-100">
          My Professional Journey.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {jobs.map((job) => (
            <div
              key={job.company}
              className={`rounded-3xl border ${job.accent.border} bg-gradient-to-br ${job.accent.gradient} to-slate-900/20 p-8 shadow-xl hover:scale-[1.02] transition`}
            >
              <p className="text-gray-200 text-sm font-medium">{job.company}</p>

              <div className="mt-2 space-y-2">
                {job.roles.map((role, i) => (
                  <div key={role.title}>
                    <h3
                      className={
                        i === 0
                          ? `text-2xl font-bold ${job.accent.title}`
                          : "text-base font-semibold text-gray-300"
                      }
                    >
                      {role.title}
                    </h3>
                    <p className="text-gray-400 text-xs italic">{role.dates}</p>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-gray-400 text-sm leading-relaxed">
                {job.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}