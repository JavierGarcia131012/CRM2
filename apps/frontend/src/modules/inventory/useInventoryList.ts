import { useEffect, useState } from 'react';
import { Product } from './inventory.types';
import { inventoryApi } from './inventory.api';

export function useInventoryList(page = 1) {
  const [items, setItems] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({ page: 1, limit: 50, total: 0, pages: 1 });

  const fetch = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await inventoryApi.list(page);
      setItems(res.data.data);
      if (res.data.pagination) {
        setPagination(res.data.pagination);
      }
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Error cargando productos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetch();
  }, [page]);

  return { items, loading, error, pagination, refetch: fetch };
}

export function useProductDetail(id: string) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const res = await inventoryApi.getById(id);
        setProduct(res.data.data);
      } catch (err: any) {
        setError(err?.response?.data?.message || 'Error cargando producto');
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  return { product, loading, error };
}
