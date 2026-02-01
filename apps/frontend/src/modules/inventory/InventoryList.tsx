import { useEffect, useState } from 'react';
import { Product } from './inventory.types';
import { inventoryApi } from './inventory.api';

export default function InventoryList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await inventoryApi.list();
        setProducts(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <div>Cargando productos...</div>;

  return (
    <div>
      <h3 className="text-lg font-semibold mb-3">Productos</h3>
      <div className="grid md:grid-cols-2 gap-4">
        {products.map(p => (
          <div key={p.id} className="p-3 border rounded">
            <div className="font-medium">{p.name}</div>
            <div className="text-sm text-gray-600">SKU: {p.sku}</div>
            <div className="text-sm font-semibold">${p.salePrice}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
