export interface NavasanItem {
  value: string;
  change: number;
  timestamp: number;
  date: string;
}

export interface NavasanResponse {
  [key: string]: NavasanItem;
}

export const CURRENCY_KEYS = {
  USD_BUY: 'usd_buy',
  USD_SELL: 'usd_sell',
  HARAT_BUY: 'harat_naghdi_buy',
  HARAT_SELL: 'harat_naghdi_sell',
  GOLD_18K: '18ayar',
  COIN_EMAMI: 'sekkeh',
};