"use client";

import { portfolio } from "@/content/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { ToolIcon } from "@/components/ui/ToolIcon";
import { ui } from "@/content/ui";

const groupOrder = ["Frontend", "Backend", "Mobile", "DevOps", "Design"] as const;

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section">
      <div className="container-page">
        <SectionHeading id="skills-title" index="03" kicker={ui.skills} title="Tools I reach for" />
        <RevealGroup className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {groupOrder.map((group) => {
            const skills = portfolio.skills.filter((skill) => skill.group === group).sort((a, b) => a.order - b.order);
            return (
              <RevealItem key={group} className="card p-6 transition-colors hover:border-primary/40">
                <h3 className="text-lg font-semibold text-fg">{group}</h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <li key={skill.name} className="chip gap-2 py-1.5 transition-colors hover:border-primary">
                      <ToolIcon name={skill.icon} />
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
