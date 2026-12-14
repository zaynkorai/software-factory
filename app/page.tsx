const GITHUB_NEW_ISSUE_URL =
  "https://github.com/zaynkorai/software-factory/issues/new";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 p-8 font-mono text-sm">
      <div className="mx-auto max-w-2xl space-y-6">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-lg font-semibold">software-factory</h1>
          <a
            href={GITHUB_NEW_ISSUE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-100 transition hover:border-emerald-500 hover:text-emerald-400"
          >
            Report Issue
          </a>
        </div>
        <p className="text-zinc-400">
          Agent-native software factory. See <code>README.md</code>,{" "}
          <code>skills/</code>, <code>specs/</code>, and{" "}
          <code>examples/target-app/</code>.
        </p>
      </div>
    </main>
  );
}
