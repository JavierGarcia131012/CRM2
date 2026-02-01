export interface Account {
  id: string;
  code: string;
  name: string;
  type: 'ASSET' | 'LIABILITY' | 'EQUITY' | 'REVENUE' | 'EXPENSE';
  category: string;
  balance: number;
  description?: string;
}

export interface IncomeStatement {
  period: {
    startDate: string;
    endDate: string;
  };
  revenue: number;
  cogs: number;
  grossProfit: number;
  grossMargin: number;
  expenses: number;
  netIncome: number;
}

export interface BalanceSheet {
  asOfDate: string;
  assets: number;
  liabilities: number;
  equity: number;
  totalLiabilitiesAndEquity: number;
}

export interface TrialBalance {
  asOfDate: string;
  accounts: TrialBalanceAccount[];
  totalDebits: number;
  totalCredits: number;
  balanced: boolean;
}

export interface TrialBalanceAccount {
  id: string;
  code: string;
  name: string;
  type: string;
  debits: number;
  credits: number;
  balance: number;
}

export interface CashFlow {
  period: {
    startDate: string;
    endDate: string;
  };
  operatingCash: number;
  investingCash: number;
  financingCash: number;
  netCashFlow: number;
}

export interface FinancialRatios {
  liquidity: {
    currentRatio: number;
    quickRatio: number;
  };
  profitability: {
    grossMargin: number;
    netMargin: number;
    roe: number;
    roa: number;
  };
  solvency: {
    debtRatio: number;
    debtToEquity: number;
  };
}

export interface JournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  description: string;
  journalEntries: JournalLine[];
  reference?: string;
  referenceType?: string;
}

export interface JournalLine {
  id: string;
  debitAccountId?: string;
  debitAccount?: Account;
  creditAccountId?: string;
  creditAccount?: Account;
  amount: number;
  memo?: string;
}

export interface AccountChart {
  byType: ChartData[];
  accounts: AccountChartData[];
}

export interface ChartData {
  type: string;
  value: number;
}

export interface AccountChartData {
  name: string;
  balance: number;
  type: string;
}

export interface AccountingEntry {
  description: string;
  date: string;
  entries: JournalEntryInput[];
  reference?: string;
  referenceType?: string;
}

export interface JournalEntryInput {
  debitAccountId?: string;
  creditAccountId?: string;
  amount: number;
  memo?: string;
}
