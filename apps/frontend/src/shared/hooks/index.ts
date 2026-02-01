import { useAuthStore } from '../stores/authStore';
import { useCallback, useState } from 'react';
import api from '../api/axios';
import { useFormValidation } from './useFormValidation';

export function useApi() {
  const { logout } = useAuthStore();

  const handleApiError = useCallback((error: any) => {
    if (error.response?.status === 401) {
      logout();
    }
    throw error;
  }, [logout]);

  return { api, handleApiError };
}

export function useForm<T>(initialValues: T, onSubmit: (values: T) => Promise<void>) {
  const [values, setValues] = useState(initialValues);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setValues((prev: T) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev: Record<string, string>) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await onSubmit(values);
    } catch (error: any) {
      setErrors(error.response?.data?.errors || { submit: 'Error desconocido' });
    } finally {
      setIsLoading(false);
    }
  };

  return { values, setValues, handleChange, handleSubmit, isLoading, errors };
}

export function usePagination(initialPage = 1, pageSize = 10) {
  const [page, setPage] = useState(initialPage);
  const [total, setTotal] = useState(0);

  const pageCount = Math.ceil(total / pageSize);

  return {
    page,
    setPage,
    pageSize,
    total,
    setTotal,
    pageCount,
    hasNextPage: page < pageCount,
    hasPreviousPage: page > 1,
  };
}

export { useFormValidation };
