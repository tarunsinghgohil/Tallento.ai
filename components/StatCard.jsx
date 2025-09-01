export default function StatCard({ value, label }) {
  return (
    <div className="rounded-2xl bg-slate-900/70 p-6 border border-white/5 text-center">
      <div className="text-3xl font-bold text-white">{value}</div>
      <div className="text-sm text-slate-400 mt-1">{label}</div>
    </div>
  );
}
