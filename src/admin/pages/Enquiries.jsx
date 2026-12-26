export default function AdminEnquiries() {
  const demo = [
    { id: 1, name: 'Sample Buyer', product: '1121 Golden Sella', qty: '2 MT', date: '2026-12-20' },
    { id: 2, name: 'Demo Importer', product: 'PR 14 White Sella', qty: '20 MT', date: '2026-12-18' },
  ];
  return (
    <div>
      <h1 className="font-display text-3xl text-gold-soft">Enquiries</h1>
      <p className="mt-1 text-sm text-white/55">
        Demo rows only. Wire form submissions to an API or email to populate this.
      </p>
      <div className="mt-6 overflow-x-auto rounded-xl border border-white/10">
        <table className="w-full min-w-[36rem] text-left text-sm">
          <thead className="bg-white/5 text-white/50">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Qty</th>
              <th className="px-4 py-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {demo.map((r) => (
              <tr key={r.id} className="border-t border-white/5">
                <td className="px-4 py-3">{r.name}</td>
                <td className="px-4 py-3 text-gold-soft">{r.product}</td>
                <td className="px-4 py-3">{r.qty}</td>
                <td className="px-4 py-3 text-white/55">{r.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
