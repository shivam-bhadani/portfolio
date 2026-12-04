import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { Period } from "@/components/Period";
import { Table, Td, Th } from "@/components/Table";
import { experiences, type Experience, type Role } from "@/data/experiences";
import { formatLength, formatMonth, monthsBetween, roleMonths } from "@/lib/dates";
import { cx } from "@/lib/cx";

export const metadata: Metadata = {
  title: "Experience",
  description: "Engineering work at Zomato, Nuvama Wealth, Airblack and Trilogy Innovations (CodeNation), across food delivery, fintech, e-commerce and developer tools.",
  alternates: { canonical: "/experience" },
};

function companyPeriod(experience: Experience) {
  const newest = experience.roles[0];
  const oldest = experience.roles[experience.roles.length - 1];
  return { start: oldest.start, end: newest.end };
}

function WorkList({ work }: { work: string[] }) {
  return (
    <ul className="flex max-w-[80ch] list-disc flex-col gap-1.5 pl-[18px] marker:text-muted">
      {work.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function RoleTimeline({ roles }: { roles: Role[] }) {
  return (
    <ol className="pt-1">
      {roles.map((role, index) => {
        const current = index === 0 && !role.end;
        return (
          <li key={role.title} className="group/role relative pb-6 pl-6 last:pb-0">
            <span aria-hidden="true" className="absolute top-3 bottom-0 left-[3px] w-px bg-rule group-last/role:hidden" />
            <span
              aria-hidden="true"
              className={cx("absolute top-[7px] left-0 size-[7px]", current ? "bg-ink" : "border border-ink bg-paper")}
            />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
              <h3 className="text-base font-semibold">{role.title}</h3>
              <span className="text-xs text-muted tabular-nums">
                <Period start={role.start} end={role.end} /> · {formatLength(roleMonths(role, roles[index - 1]))}
              </span>
            </div>
            <div className="mt-2.5">
              <WorkList work={role.work} />
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export default function ExperiencePage() {
  return (
    <PageShell current="experience">
      <h1 className="text-xl font-semibold">Experience</h1>
      <p className="mt-1.5 max-w-prose text-md text-muted">
        Engineering work across food delivery, fintech, e-commerce and developer tools.
      </p>

      <div className="mt-6">
        <Table minWidth={600}>
          <thead>
            <tr>
              <Th>Company</Th>
              <Th>Role</Th>
              <Th align="right">Period</Th>
              <Th align="right">Length</Th>
            </tr>
          </thead>
          <tbody>
            {experiences.flatMap((experience) =>
              experience.roles.map((role, index) => (
                <tr key={`${experience.id}-${role.title}`}>
                  {index === 0 ? (
                    <Td rowSpan={experience.roles.length} className="font-medium">
                      <a href={`#${experience.id}`}>{experience.company}</a>
                    </Td>
                  ) : null}
                  <Td>
                    {role.title}
                    {experience.roles[index + 1] ? (
                      <span className="ml-2 text-xs text-muted">
                        Promoted <time dateTime={role.start}>{formatMonth(role.start)}</time>
                      </span>
                    ) : null}
                  </Td>
                  <Td align="right" className="text-xs whitespace-nowrap">
                    <Period start={role.start} end={role.end} />
                  </Td>
                  <Td align="right" className="text-xs whitespace-nowrap">
                    {formatLength(roleMonths(role, experience.roles[index - 1]))}
                  </Td>
                </tr>
              )),
            )}
          </tbody>
        </Table>
      </div>

      <div className="mt-10 flex flex-col gap-10">
        {experiences.map((experience) => {
          const period = companyPeriod(experience);
          const single = experience.roles.length === 1;
          return (
            <section key={experience.id} id={experience.id} aria-labelledby={`${experience.id}-title`}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 border-b border-ink pb-2">
                <h2 id={`${experience.id}-title`} className="text-md font-semibold">
                  {experience.company}
                  {single ? <span className="font-normal text-muted"> · {experience.roles[0].title}</span> : null}
                </h2>
                <span className="text-xs text-muted tabular-nums">
                  <Period start={period.start} end={period.end} />
                  {single ? null : <> · {formatLength(monthsBetween(period.start, period.end))}</>}
                </span>
              </div>
              <div className="pt-3">
                {single ? <WorkList work={experience.roles[0].work} /> : <RoleTimeline roles={experience.roles} />}
              </div>
            </section>
          );
        })}
      </div>
    </PageShell>
  );
}
