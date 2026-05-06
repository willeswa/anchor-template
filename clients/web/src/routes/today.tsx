export function TodayRoute() {
  return (
    <main className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-xl text-center space-y-4">
        <h1 className="font-display text-4xl font-bold text-anchor-indigo">Anchor</h1>
        <p className="text-anchor-text-muted">
          Scaffold is live. Replace this route with your first feature in{" "}
          <code className="font-mono text-anchor-text">src/routes/today.tsx</code>.
        </p>
        <p className="text-sm text-anchor-text-muted">
          See <code className="font-mono">docs/project-structure.md</code> for where things go.
        </p>
      </div>
    </main>
  );
}
