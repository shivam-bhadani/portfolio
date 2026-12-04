import type { Metadata } from "next";
import { Emphasis } from "@/components/Emphasis";
import { PageShell } from "@/components/PageShell";
import { Period } from "@/components/Period";
import { Table, Td, Th } from "@/components/Table";
import { companyPeriod, experiences, type Role } from "@/data/experiences";
import { formatMonth } from "@/lib/dates";
import { cx } from "@/lib/cx";

export const metadata: Metadata = {
  title: "Experience",
  description: "Engineering work at Zomato, Nuvama Wealth, Airblack and Trilogy Innovations (CodeNation), across food delivery, fintech, e-commerce and developer tools.",
  alternates: { canonical: "/experience" },
};

function WorkList({ work }: { work: string[] }) {
  return (
    <ul className="flex max-w-[80ch] list-disc flex-col gap-1.5 pl-4.5 marker:text-muted">
      {work.map((item) => (
        <li key={item}>
          <Emphasis text={item} />
        </li>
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
            <span aria-hidden="true" className="absolute top-3 bottom-0 left-0.75 w-px bg-rule group-last/role:hidden" />
            <span
              aria-hidden="true"
              className={cx("absolute top-1.75 left-0 size-1.75", current ? "bg-ink" : "border border-ink bg-paper")}
            />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
              <h3 className="text-base font-semibold">{role.title}</h3>
              <span className="text-xs text-muted tabular-nums">
                <Period start={role.start} end={role.end} />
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
        <Table minWidth={520} label="Experience summary">
          <thead>
            <tr>
              <Th>Company</Th>
              <Th>Role</Th>
              <Th align="right">Period</Th>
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
                  {index === 0 ? (
                    <Td rowSpan={experience.roles.length} align="right" className="text-xs whitespace-nowrap">
                      <Period {...companyPeriod(experience)} />
                    </Td>
                  ) : null}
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
