import React from 'react';
import type { OrderStatus } from '../types/shop';

const styles: Record<OrderStatus, string> = {
  'Menunggu Pembayaran': 'bg-coral-soft text-terracotta',
  'Menunggu Verifikasi': 'bg-[#FFF1D6] text-[#8A5A00]',
  Diproses: 'bg-[#E4ECF7] text-[#1F3E6E]',
  Dikirim: 'bg-[#E4E8DA] text-[#4A5A2A]',
  Selesai: 'bg-[#DDF0E3] text-[#1F6B3B]'
};

export function OrderStatusBadge({ status }: {status: OrderStatus;}) {
  return <span className={`inline-flex shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}>{status}</span>;
}