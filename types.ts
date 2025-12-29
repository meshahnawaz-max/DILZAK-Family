
export enum TransactionType {
  SALE = 'SALE',
  PURCHASE = 'PURCHASE',
  EXPENSE = 'EXPENSE',
  PRODUCTION = 'PRODUCTION',
  RECEIPT = 'RECEIPT',
  PAYMENT = 'PAYMENT'
}

export enum ItemCategory {
  RAW_MATERIAL = 'RAW_MATERIAL',
  WIP = 'WIP',
  FINISHED_GOODS = 'FINISHED_GOODS'
}

export interface Party {
  id: string;
  name: string;
  type: 'Customer' | 'Supplier' | 'Agent' | 'Transporter';
  phone: string;
  balance: number;
  currency: 'PKR' | 'USD';
}

export interface Item {
  id: string;
  name: string;
  category: ItemCategory;
  stock: number;
  unit: string;
  salesPrice: number;
  purchasePrice: number;
  godownId: string;
}

export interface Godown {
  id: string;
  name: string;
  location: string;
}

export interface Account {
  id: string;
  name: string;
  type: 'Bank' | 'Cash';
  balance: number;
  accountNo?: string;
}

export interface Asset {
  id: string;
  name: string;
  value: number;
  purchaseDate: string;
  depreciationRate: number;
}

export interface BOM {
  id: string;
  finishedGoodId: string;
  components: {
    itemId: string;
    quantity: number;
  }[];
  laborCost: number;
}

export interface ProductionOrder {
  id: string;
  bomId: string;
  quantity: number;
  status: 'Pending' | 'In Progress' | 'Completed';
  date: string;
}

export interface Transaction {
  id: string;
  type: TransactionType;
  partyId?: string;
  items: {
    itemId: string;
    quantity: number;
    price: number;
  }[];
  totalAmount: number;
  date: string;
  referenceNo: string;
}

export interface AppState {
  parties: Party[];
  items: Item[];
  godowns: Godown[];
  accounts: Account[];
  assets: Asset[];
  boms: BOM[];
  productionOrders: ProductionOrder[];
  transactions: Transaction[];
  currency: 'PKR' | 'USD';
}
