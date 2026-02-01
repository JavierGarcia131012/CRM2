import { useEffect, useState } from 'react';
import { CashRegister } from './cashRegister.types';
import { cashRegisterApi } from './cashRegister.api';

export default function CashRegisterList() {
  const [items, setItems] = useState<CashRegister[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await cashRegisterApi.list();
        setItems(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <div>Cargando cajas...</div>;

  return (
    <div>
      <h3 className="text-lg font-semibold mb-3">Cajas Registradoras</h3>
      <ul className="space-y-2">
        {items.map(i => (
          <li key={i.id} className="p-3 border rounded">
            <div className="font-medium">{i.name}</div>
            <div className="text-sm text-gray-600">Saldo: ${i.currentBalance}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
