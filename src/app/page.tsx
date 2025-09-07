import SectionCard from "@/components/SectionCard";

export default function Home() {
  return (
    <section className="space-y-14">
      <div className="space-y-5">
        <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">
          Hi, I'm Vikas
        </h1>
        <p className="text-base sm:text-lg text-black/70 dark:text-white/70 max-w-2xl">
          I build performant web experiences focused on clarity and craft.
          Currently exploring modern frontend architectures, design systems, and
          CI/CD, Devops and Cloud Tools.
        </p>
      </div>

      <div className="space-y-5">
        <h2 className="text-xl font-medium tracking-tight">Explore</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <SectionCard
            href="/work"
            title="Work"
            description="Professional experience and impact."
          />
          <SectionCard
            href="/projects"
            title="Projects"
            description="Selected work with notes and links."
          />
          <SectionCard
            href="/notes"
            title="Notes"
            description="Short pieces and learnings along the way."
          />
          <SectionCard
            href="/about"
            title="About"
            description="Who I am, what I do, and how to reach me."
          />
        </div>
      </div>
    </section>
  );
}
