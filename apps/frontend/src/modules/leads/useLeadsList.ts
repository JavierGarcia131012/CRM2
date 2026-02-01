import { useEffect, useState } from 'react';
import { Lead } from './leads.types';
import { leadsApi } from './leads.api';

export function useLeadsList(page = 1) {
  const [items, setItems] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({ page: 1, limit: 50, total: 0, pages: 1 });

  const fetch = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await leadsApi.list(page);
      setItems(res.data.data);
      if (res.data.pagination) {
        setPagination(res.data.pagination);
      }
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Error cargando leads');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetch();
  }, [page]);

  return { items, loading, error, pagination, refetch: fetch };
}

export function useLeadDetail(id: string) {
  const [lead, setLead] = useState<Lead | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const res = await leadsApi.getById(id);
        setLead(res.data.data);
      } catch (err: any) {
        setError(err?.response?.data?.message || 'Error cargando lead');
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  return { lead, loading, error };
}
