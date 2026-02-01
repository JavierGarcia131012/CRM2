import { useEffect, useState } from 'react';
import { accountingApi } from './accounting.api';
import {
  Account,
  IncomeStatement,
  BalanceSheet,
  TrialBalance,
  CashFlow,
  FinancialRatios,
  AccountChart,
} from './accounting.types';

export function useAccounting(period: 'week' | 'month' | 'year' = 'month') {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [income, setIncome] = useState<IncomeStatement | null>(null);
  const [balance, setBalance] = useState<BalanceSheet | null>(null);
  const [trial, setTrial] = useState<TrialBalance | null>(null);
  const [cashFlow, setCashFlow] = useState<CashFlow | null>(null);
  const [ratios, setRatios] = useState<FinancialRatios | null>(null);
  const [chart, setChart] = useState<AccountChart | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const getDateRange = (p: string) => {
    const now = new Date();
    let start: Date;

    if (p === 'week') {
      start = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    } else if (p === 'month') {
      start = new Date(now.getFullYear(), now.getMonth(), 1);
    } else {
      start = new Date(now.getFullYear(), 0, 1);
    }

    return {
      startDate: start.toISOString(),
      endDate: now.toISOString(),
    };
  };

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError(null);
        const { startDate, endDate } = getDateRange(period);

        const [accRes, incRes, balRes, trialRes, cfRes, ratioRes, chartRes] = await Promise.all([
          accountingApi.accounts(),
          accountingApi.incomeStatement(startDate, endDate),
          accountingApi.balanceSheet(),
          accountingApi.trialBalance(),
          accountingApi.cashFlow(startDate, endDate),
          accountingApi.ratios(startDate, endDate),
          accountingApi.chart(startDate, endDate),
        ]);

        setAccounts(accRes.data.data);
        setIncome(incRes.data.data);
        setBalance(balRes.data.data);
        setTrial(trialRes.data.data);
        setCashFlow(cfRes.data.data);
        setRatios(ratioRes.data.data);
        setChart(chartRes.data.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error al cargar datos contables');
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, [period]);

  return {
    accounts,
    income,
    balance,
    trial,
    cashFlow,
    ratios,
    chart,
    loading,
    error,
  };
}
