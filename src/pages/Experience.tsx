import workExperienceData from "../data/workExperience.json";
import classes from "../data/classes.json";

const MONTHS: Record<string, string> = {
  January: "jan",
  February: "feb",
  March: "mar",
  April: "apr",
  May: "may",
  June: "jun",
  July: "jul",
  August: "aug",
  September: "sep",
  October: "oct",
  November: "nov",
  December: "dec",
};

// "November 2026 - Present" -> "nov 2026 – now"
const formatDate = (date: string) =>
  date
    .replace(
      /\b[A-Z][a-z]+\b/g,
      (m) => MONTHS[m] ?? (m === "Present" ? "now" : m),
    )
    .replace(" - ", " – ");

export const SectionHeading = ({ children }: { children: React.ReactNode }) => (
  <h2 className="font-serif italic font-normal text-xl m-0 pt-3 mb-8 border-t border-rule">
    {children}
  </h2>
);

type Company = {
  name: string;
  date: string;
  role: string;
  team?: string;
  description: string[];
};

const Row = ({ name, date, role, team, description }: Company) => {
  const skills = description.find((d) => d.startsWith("Skills:"));
  const notes = description.filter((d) => d !== skills);

  return (
    <li className="grid sm:grid-cols-[9.5rem_1fr] gap-x-8 gap-y-1">
      <span className="font-mono text-xs text-muted pt-1.5">
        {formatDate(date)}
      </span>
      <div>
        <p className="m-0">
          <span className="font-medium">{name}</span>
          <span className="text-muted"> -- {role}</span>
        </p>
        {team && <p className="m-0 text-muted text-base">{team}</p>}
        {notes.map((n) => (
          <p key={n} className="m-0 mt-1 text-base">
            {n.trim()}
          </p>
        ))}
        {skills && (
          <p className="m-0 mt-2 font-mono text-xs text-muted">
            {skills.replace("Skills:", "").trim().toLowerCase()}
          </p>
        )}
      </div>
    </li>
  );
};

export const Experience = () => (
  <div className="flex flex-col gap-20">
    <div>
      <SectionHeading>work</SectionHeading>
      <ul className="list-none p-0 m-0 flex flex-col gap-9">
        {(workExperienceData.companies as Company[]).map((company) => (
          <Row key={company.name} {...company} />
        ))}
      </ul>
    </div>

    <div>
      <SectionHeading>school</SectionHeading>
      <div className="grid sm:grid-cols-[9.5rem_1fr] gap-x-8 gap-y-1">
        <span className="font-mono text-xs text-muted pt-1.5">
          class of 2022
        </span>
        <div>
          <p className="m-0">
            <span className="font-medium">Stanford University</span>
            <span className="text-muted">
              {" "}
              -- B.S. Symbolic Systems, Human-Centered AI
            </span>
          </p>
          <ul className="list-none p-0 m-0 mt-4 flex flex-col gap-1.5">
            {classes.map((course) => {
              const splitAt = course.indexOf(": ");
              const code = (
                splitAt === -1 ? course : course.slice(0, splitAt)
              ).toLowerCase();
              const title = splitAt === -1 ? "" : course.slice(splitAt + 2);
              return (
                <li
                  key={course}
                  className="grid grid-cols-[6.5rem_1fr] gap-x-3 items-baseline"
                >
                  <span className="font-mono text-xs text-muted">{code}</span>
                  <span className="text-base leading-snug">{title}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  </div>
);
