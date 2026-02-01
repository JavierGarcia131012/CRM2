import { useEffect, useState } from 'react';
import { Customer } from './customers.types';
import { customersApi } from './customers.api';

export default function CustomersList() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await customersApi.list();
        setCustomers(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <div>Cargando clientes...</div>;

  return (
    <div>
      <h3 className="text-lg font-semibold mb-3">Clientes</h3>
      <ul className="space-y-2">
        {customers.map(c => (
          <li key={c.id} className="p-3 border rounded">
            <div className="font-medium">{c.companyName ?? `${c.firstName} ${c.lastName}`}</div>
            <div className="text-sm text-gray-600">{c.email} • {c.phone}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
