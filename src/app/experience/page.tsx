import type { Metadata } from "next";
import { Emphasis } from "@/components/Emphasis";
import { PageShell } from "@/components/PageShell";
import { Period } from "@/components/Period";
import { companyPeriod, experiences, type Role } from "@/data/experiences";
import { cx } from "@/lib/cx";

export const metadata: Metadata = {
  title: "Experience",
  description: "Engineering work at Zomato, Nuvama Wealth, Airblack and Trilogy Innovations (CodeNation), across food delivery, fintech, e-commerce and developer tools.",
  alternates: { canonical: "/experience" },
};

function WorkList({ work }: { work: string[] }) {
  return (
    <ul className="flex max-w-[75ch] list-disc flex-col gap-1.5 pl-4.5 marker:text-muted">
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
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
              <h3 className="text-md font-semibold">{role.title}</h3>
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
      <div className="border-b border-rule pb-9">
        <p className="font-mono text-xs font-medium tracking-wide text-muted uppercase">Experience</p>
        <h1 className="mt-2 max-w-[32ch] text-2xl font-semibold">From intern to SDE 2 at Zomato.</h1>
        <p className="mt-5 max-w-prose text-md">
          Engineering work across food delivery, fintech, e-commerce and developer tools.
        </p>
      </div>

      <div className="mt-9 grid items-start gap-x-12 gap-y-9 lg:grid-cols-[minmax(0,1fr)_260px]">
        <nav aria-label="Companies" className="hidden lg:sticky lg:top-6 lg:col-start-2 lg:row-start-1 lg:block">
          <p className="mb-1 text-xs font-medium text-muted">Companies</p>
          <ol>
            {experiences.map((experience) => {
              const period = companyPeriod(experience);
              const roles = experience.roles
                .map((role) => role.title.replace("Software Development Engineer", "SDE"))
                .reverse();
              return (
                <li key={experience.id} className="border-b border-rule last:border-b-0">
                  <a
                    href={`#${experience.id}`}
                    className="-mx-2 flex flex-col gap-0.5 rounded-control px-2 py-2.5 text-ink hover:bg-wash hover:text-ink hover:no-underline"
                  >
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="min-w-0 font-medium">{experience.shortName ?? experience.company}</span>
                      <span className="shrink-0 text-xs text-muted tabular-nums">
                        <Period start={period.start} end={period.end} />
                      </span>
                    </span>
                    <span className="text-sm text-muted">{roles.join(" → ")}</span>
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="flex min-w-0 flex-col gap-10 lg:col-start-1 lg:row-start-1">
          {experiences.map((experience) => {
            const period = companyPeriod(experience);
            const single = experience.roles.length === 1;
            return (
              <section key={experience.id} id={experience.id} aria-labelledby={`${experience.id}-title`}>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 border-b border-ink pb-2">
                  <h2 id={`${experience.id}-title`} className="text-lg font-semibold">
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
      </div>
    </PageShell>
  );
}
