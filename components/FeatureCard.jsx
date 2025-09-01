export default function FeatureCard({ icon, title, desc }) {
  return (
    <div className="rounded-2xl bg-slate-900/70 p-5 border border-white/5 hover:border-white/10 transition">
      <div className="mb-3">{icon}</div>
      <h3 className="font-semibold text-white mb-1">{title}</h3>
      <p className="text-sm text-slate-300">{desc}</p>
    </div>
  );
}
