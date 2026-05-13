export type Status = "BELUM LUNAS" | "DP" | "LUNAS";

export interface LineItem {
  id: string;
  deskripsi: string;
  qty: number;
  hargaSatuan: number;
  subtotal: number;
}

export interface Invoice {
  id: string;
  nomorInvoice: string;
  tanggal: string;
  jatuhTempo: string;
  klien: {
    nama: string;
    alamat: string;
    email?: string;
    telepon?: string;
  };
  items: LineItem[];
  subtotal: number;
  diskon: number;
  ppn: number;
  totalPpn: number;
  totalAkhir: number;
  dp: number;
  sisaBayar: number;
  status: Status;
  catatan?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Nota {
  id: string;
  nomorNota: string;
  invoiceId: string;
  nomorInvoiceRef: string;
  tanggal: string;
  klienNama: string;
  jumlahDibayar: number;
  metodePembayaran: "Transfer Bank" | "Cash" | "QRIS" | "Lainnya";
  rekeningTujuan?: string;
  keterangan?: string;
  createdAt: string;
}

export interface ProjectScope {
  id: string;
  judul: string;
  klienNama: string;
  rawInput: string;
  scopeDocument: string;
  tanggalDibuat: string;
  status: "DRAFT" | "FINAL";
  createdAt: string;
  updatedAt: string;
}

export const STORAGE_KEYS = {
  INVOICES: "kinasihku_invoices",
  NOTAS: "kinasihku_notas",
  SCOPES: "kinasihku_scopes",
  COUNTER_INVOICE: "kinasihku_counter_inv",
  COUNTER_NOTA: "kinasihku_counter_not",
  COUNTER_SCOPE: "kinasihku_counter_skp",
} as const;
