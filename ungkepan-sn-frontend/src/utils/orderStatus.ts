import type { Order } from '../types'

export function isAwaitingConfirm(order: Order): boolean {
  return order.status === 'shipped' || (order.shippingMethod === 'ambil' && order.status === 'processed')
}

export function isPickup(order: Order): boolean {
  return order.shippingMethod === 'ambil'
}

export function getAwaitingConfirmMessage(order: Order): string {
  if (isPickup(order)) {
    return 'Pesanan kamu sudah bisa diambil di tempat. Tunjukkan kode pesanan saat ambil.'
  }
  return 'Pesanan sudah dalam perjalanan menuju kamu. Saat sudah sampai di tangan, jangan lupa konfirmasi dengan tekan tombol hijau "Pesanan Sudah Diterima" di kartu pesanan ya, biar pesananmu tercatat sebagai Selesai.'
}