import { useEffect, useState } from 'react';
import { Lead } from './leads.types';
import { leadsApi } from './leads.api';

export default function LeadsList() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await leadsApi.list();
        setLeads(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <div>Cargando leads...</div>;

  return (
    <div>
      <h3 className="text-lg font-semibold mb-3">Leads</h3>
      <ul className="space-y-2">
        {leads.map(l => (
          <li key={l.id} className="p-3 border rounded">
            <div className="font-medium">{l.contactName ?? l.companyName}</div>
            <div className="text-sm text-gray-600">{l.status} • {l.priority}</div>
            <div className="text-sm">Valor estimado: ${l.estimatedValue}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
