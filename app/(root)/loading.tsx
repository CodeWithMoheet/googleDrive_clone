// Shown instantly while the dashboard's data loads, so clicking "Dashboard" never feels frozen.
export default function Loading() {
  return (
    <div className="dashboard-container" aria-busy="true" aria-label="Loading dashboard">
      <section>
        <div className="h-[280px] animate-pulse rounded-[20px] bg-light-400" />

        <ul className="dashboard-summary-list">
          {Array.from({ length: 4 }).map((_, index) => (
            <li key={index} className="h-[190px] animate-pulse rounded-[20px] bg-light-400" />
          ))}
        </ul>
      </section>

      <section className="dashboard-recent-files">
        <div className="h-8 w-56 animate-pulse rounded bg-light-400" />

        <ul className="mt-5 flex flex-col gap-5">
          {Array.from({ length: 5 }).map((_, index) => (
            <li key={index} className="h-14 animate-pulse rounded-xl bg-light-400" />
          ))}
        </ul>
      </section>
    </div>
  );
}
