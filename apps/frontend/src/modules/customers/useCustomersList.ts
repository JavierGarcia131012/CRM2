import { useEffect, useState } from 'react';
import { Customer } from './customers.types';
import { customersApi } from './customers.api';

export function useCustomersList(page = 1) {
  const [items, setItems] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({ page: 1, limit: 50, total: 0, pages: 1 });

  const fetch = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await customersApi.list(page);
      setItems(res.data.data);
      if (res.data.pagination) {
        setPagination(res.data.pagination);
      }
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Error cargando clientes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetch();
  }, [page]);

  return { items, loading, error, pagination, refetch: fetch };
}

export function useCustomerDetail(id: string) {
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const res = await customersApi.getById(id);
        setCustomer(res.data.data);
      } catch (err: any) {
        setError(err?.response?.data?.message || 'Error cargando cliente');
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  return { customer, loading, error };
}
