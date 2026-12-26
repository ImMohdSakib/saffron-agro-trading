import { varieties } from '../../data/catalog';

export default function AdminProducts() {
  return (
    <div>
      <h1 className="font-display text-3xl text-gold-soft">Products</h1>
      <p className="mt-1 text-sm text-white/55">
        Read-only list from site data. Connect a backend later to edit live.
      </p>
      <div className="mt-6 overflow-x-auto rounded-xl border border-white/10">
        <table className="w-full min-w-[40rem] text-left text-sm">
          <thead className="bg-white/5 text-white/50">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Type</th>
              <th className="px-4 py-3 font-medium">Process</th>
            </tr>
          </thead>
          <tbody>
            {varieties.map((v) => (
              <tr key={v.name} className="border-t border-white/5 hover:bg-white/[0.03]">
                <td className="px-4 py-3 text-gold-soft">{v.name}</td>
                <td className="px-4 py-3 text-white/70">{v.type}</td>
                <td className="px-4 py-3 text-white/70">{v.process}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
