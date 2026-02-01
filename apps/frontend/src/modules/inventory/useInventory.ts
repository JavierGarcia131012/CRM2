import { useState, useEffect } from 'react';
import { Product } from './inventory.types';
import { inventoryApi } from './inventory.api';

export function useInventory() {
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await inventoryApi.list();
        setItems(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return { items, loading, refresh: async () => { setLoading(true); const res = await inventoryApi.list(); setItems(res.data.data); setLoading(false); } };
}
