import { skillCategories, experiences } from "@/data/skills";
import SectionHeading from "@/components/ui/SectionHeading";
import SkillBadge from "@/components/ui/SkillBadge";

export default function Skills() {
  return (
    <section id="skills" className="bg-gray-50 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading title="Skills & Experience" />

        {/* Skills */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category) => (
            <div key={category.category}>
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500">
                {category.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <SkillBadge key={skill} name={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Experience */}
        {experiences.length > 0 && (
          <div className="mt-16">
            <h3 className="mb-8 text-center text-2xl font-bold text-gray-900">
              Experience
            </h3>
            <div className="space-y-6">
              {experiences.map((exp) => (
                <div
                  key={`${exp.company}-${exp.role}`}
                  className="rounded-xl border border-gray-200 bg-white p-6"
                >
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">
                        {exp.role}
                      </h4>
                      <p className="text-blue-600">{exp.company}</p>
                    </div>
                    <span className="text-sm text-gray-500">{exp.period}</span>
                  </div>
                  <p className="mt-3 text-gray-600">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
