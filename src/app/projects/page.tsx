export default function ProjectsPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">Projects</h1>
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="rounded-lg border border-black/10 dark:border-white/10 p-5">
          <h2 className="font-medium">Project One</h2>
          <p className="text-sm text-black/70 dark:text-white/70 mt-2">
            {/* A short description goes here. */}
            Bananeka Time nahi hai
          </p>
        </div>
        <div className="rounded-lg border border-black/10 dark:border-white/10 p-5">
          <h2 className="font-medium">Project Two</h2>
          <p className="text-sm text-black/70 dark:text-white/70 mt-2">
            {/* Another project description. */}
            Jaldi banata hu bohot kuch
          </p>
        </div>
      </div>
    </section>
  );
}
