import { useEffect, useState } from 'react';
import { CashRegister, CashMovement } from './cashRegister.types';
import { cashRegisterApi } from './cashRegister.api';

export function useCashRegisterList() {
  const [items, setItems] = useState<CashRegister[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetch = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await cashRegisterApi.list();
      setItems(res.data.data);
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Error cargando cajas');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetch();
  }, []);

  return { items, loading, error, refetch: fetch };
}

export function useCashRegisterDetail(id: string) {
  const [cashRegister, setCashRegister] = useState<CashRegister | null>(null);
  const [movements, setMovements] = useState<CashMovement[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetch = async () => {
    try {
      setLoading(true);
      const [regRes, movRes] = await Promise.all([
        cashRegisterApi.getById(id),
        cashRegisterApi.movements(id),
      ]);
      setCashRegister(regRes.data.data);
      setMovements(movRes.data.data || []);
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Error cargando caja');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetch();
  }, [id]);

  return { cashRegister, movements, loading, error, refetch: fetch };
}
