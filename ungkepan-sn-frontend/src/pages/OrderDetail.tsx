import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Check, Clock, Package, MapPin, CreditCard, Truck } from '@phosphor-icons/react'
import { getOrder, resolveImage } from '../api/client'
import { isPickup } from '../utils/orderStatus'
import type { Order } from '../types'

const statusConfig: Record<string, { label: string; color: string }> = {
  pending: { label: 'Menunggu Konfirmasi', color: 'text-amber-500' },
  processed: { label: 'Diproses', color: 'text-blue-500' },
  shipped: { label: 'Dikirim', color: 'text-orange-500' },
  completed: { label: 'Selesai', color: 'text-green-500' },
}

const paymentLabel = (m: string) => (m === 'cod' ? 'Bayar di Tempat' : m === 'transfer' ? 'Transfer Bank' : 'E-Wallet')
const shippingLabel = (m: string) =>
  m === 'ambil' ? 'Ambil Langsung' : m === 'lokal' ? 'Lokal' : m === 'gosend' ? 'GoSend' : m === 'jne' ? 'JNE' : m === 'jnt' ? 'J&T' : m

export default function OrderDetail() {
  const { order_code } = useParams<{ order_code: string }>()
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    setLoading(true)
    setError('')
    if (!order_code) {
      setError('Kode pesanan tidak valid')
      setLoading(false)
      return
    }
    getOrder(order_code)
      .then((o: Order | null) => {
        if (!active) return
        setOrder(o || null)
        if (!o) setError('Pesanan tidak ditemukan')
        setLoading(false)
      })
      .catch(() => {
        if (!active) return
        setError('Gagal memuat pesanan')
        setLoading(false)
      })
    return () => {
      active = false
    }
  }, [order_code])

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-3 animate-pulse">
          <Package size={32} className="text-zinc-300" />
          <p className="text-zinc-500 text-sm">Memuat pesanan…</p>
        </div>
      </div>
    )
  }

  if (error || !order) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <Clock size={40} className="text-zinc-300 mb-4" />
        <h2 className="text-xl font-bold text-zinc-800 mb-2">{error || 'Pesanan tidak ditemukan'}</h2>
        <Link to="/profil?tab=pesanan" className="inline-flex items-center gap-2 px-6 py-2.5 text-base font-bold text-white bg-[#EA580C] hover:bg-[#d94e0b] rounded-[8px] transition-colors">
          <Check size={16} /> Kembali ke Pesanan Saya
        </Link>
      </div>
    )
  }

  const parsed = new Date(order.createdAt || new Date().toISOString())
  const date = isNaN(parsed.getTime())
    ? '-'
    : `${parsed.getDate()} ${parsed.toLocaleString('id-ID', { month: 'long' })} ${parsed.getFullYear()} pukul ${String(parsed.getHours()).padStart(2, '0')}.${String(parsed.getMinutes()).padStart(2, '0')}`
  const status = statusConfig[order.status] || statusConfig.pending

  return (
    <div className="max-w-4xl mx-auto px-4 mt-12 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs text-zinc-400">{date}</p>
          <h1 className="text-2xl font-bold text-zinc-800">Pesanan: {order.order_code}</h1>
        </div>
        <span className={`inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full ${status.color}`}>
          {status.label}
        </span>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-zinc-200 p-5">
          <h2 className="text-sm font-semibold text-zinc-800 mb-3 flex items-center gap-2">
            <MapPin size={16} className="text-brand-600" /> Detail Pemesan
          </h2>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-zinc-500">Nama</dt>
              <dd className="text-zinc-800 font-medium">{order.customerName}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-zinc-500">Telepon</dt>
              <dd className="text-zinc-800 font-medium">{order.phone}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-zinc-500">Alamat</dt>
              <dd className="text-zinc-800 font-medium">{order.address}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-zinc-500">Kota</dt>
              <dd className="text-zinc-800 font-medium">{order.city}</dd>
            </div>
            {order.notes && (
              <div className="flex justify-between">
                <dt className="text-zinc-500">Catatan</dt>
                <dd className="text-zinc-800 font-medium">{order.notes}</dd>
              </div>
            )}
          </dl>
        </div>

        <div className="bg-[#fdf7f1] rounded-[14px] border border-[#f5dcc9] p-4 md:p-6">
          <h2 className="text-sm font-semibold text-zinc-800 mb-3 flex items-center gap-2">
            <CreditCard size={16} className="text-orange-600" /> Pembayaran &amp; Pengiriman
          </h2>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-zinc-500">Pembayaran</dt>
              <dd className="text-zinc-800 font-medium">{paymentLabel(order.paymentMethod)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-zinc-500">Pengiriman</dt>
              <dd className="text-zinc-800 font-medium">{shippingLabel(order.shippingMethod)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-zinc-500">Total</dt>
              <dd className="text-lg font-bold text-brand-600">
                Rp {order.total.toLocaleString('id-ID')}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="bg-white rounded-[10px] border border-zinc-100 p-4 md:p-6">
        <h2 className="text-sm font-semibold text-zinc-800 mb-3 flex items-center gap-2">
          <Package size={16} className="text-brand-600" /> Item Pesanan
        </h2>
        <div className="space-y-4">
          {order.items.map((item) => {
            const it = item as any
            const name = it.product?.name || it.product_name || 'Produk'
            const price = Number(it.product?.price ?? it.product_price ?? 0)
            const qty = it.quantity
            const storedImage = it.image || it.product?.image || ''
            const image = storedImage ? resolveImage(storedImage) : ''
            const id = it.product?.id ?? it.product_id ?? String(name)
            return (
              <div key={id} className="flex items-center gap-3">
                {image ? (
                  <img src={image} alt={name} className="w-12 h-12 object-cover rounded-[8px] bg-zinc-100" loading="lazy" />
                ) : (
                  <div className="w-12 h-12 rounded-[8px] bg-zinc-100 flex items-center justify-center text-zinc-400 font-bold text-sm shrink-0">
                    {name.slice(0, 1)}
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-zinc-800 truncate">{name}</p>
                  <p className="text-xs text-zinc-400">x{qty}</p>
                </div>
                <span className="font-medium text-zinc-800 whitespace-nowrap text-right">
                  Rp {(price * qty).toLocaleString('id-ID')}
                </span>
              </div>
            )
          })}
          <div className="border-t border-zinc-100 pt-4 flex justify-between text-sm font-bold text-zinc-800">
            <span>Total</span>
            <span>Rp {order.total.toLocaleString('id-ID')}</span>
          </div>
        </div>
      </div>

      <div className="bg-[#eef2f7] rounded-[12px] border border-zinc-200 p-4">
        <h2 className="text-sm font-semibold text-zinc-800 mb-2 flex items-center gap-2">
          <Truck size={16} className="text-brand-600" /> Status
        </h2>
        <p className={`text-sm ${status.color} font-semibold`}>{status.label}</p>
        {order.status === 'shipped' && (
          <p className="text-xs text-zinc-500 mt-1">Pesanan sudah dalam perjalanan. Konfirmasi saat sudah sampai di tangan.</p>
        )}
        {isPickup(order) && order.status === 'processed' && (
          <p className="text-xs text-zinc-500 mt-1">Pesanan sudah bisa diambil di tempat. Tunjukkan kode pesanan saat ambil.</p>
        )}
      </div>

      <div className="flex gap-3 flex-wrap">
        <Link to="/profil?tab=pesanan" className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-base font-bold text-zinc-600 border border-zinc-200 rounded-[10px] hover:bg-zinc-100 transition-colors">
          Kembali ke Pesanan Saya
        </Link>
        <button
          onClick={() => {
            const printWindow = window.open('', '_blank')
            if (!printWindow) return
            const date = parsed.toLocaleDateString('id-ID', {
              day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit',
            })
            const shippingLabel = order.shippingMethod === 'ambil' ? 'Ambil Langsung' : order.shippingMethod === 'lokal' ? 'Lokal' : order.shippingMethod === 'gosend' ? 'GoSend' : order.shippingMethod === 'jne' ? 'JNE' : order.shippingMethod === 'jnt' ? 'J&T' : order.shippingMethod
            const paymentLabel = order.paymentMethod === 'cod' ? 'Bayar di Tempat' : order.paymentMethod === 'transfer' ? 'Transfer Bank' : 'E-Wallet'
            printWindow.document.write(`
              <!DOCTYPE html>
              <html>
              <head>
                <title>Struk Pesanan ${order.order_code}</title>
                <style>
                  body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 20px; max-width: 400px; margin: 0 auto; }
                  .header { text-align: center; margin-bottom: 20px; border-bottom: 2px solid #EA580C; padding-bottom: 15px; }
                  .logo { font-size: 24px; font-weight: bold; color: #EA580C; }
                  .order-code { font-size: 14px; color: #666; margin-top: 5px; }
                  .section { margin: 15px 0; }
                  .section-title { font-weight: bold; color: #333; border-bottom: 1px solid #eee; padding-bottom: 5px; margin-bottom: 10px; }
                  .row { display: flex; justify-content: space-between; margin: 5px 0; font-size: 14px; }
                  .row dt { color: #666; }
                  .row dd { font-weight: 500; text-align: right; }
                  .items { margin: 15px 0; }
                  .item { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #f0f0f0; font-size: 13px; }
                  .item-name { flex: 1; }
                  .item-qty { color: #666; margin: 0 10px; white-space: nowrap; }
                  .item-price { font-weight: 500; white-space: nowrap; }
                  .total { font-size: 18px; font-weight: bold; text-align: right; color: #EA580C; margin-top: 15px; padding-top: 10px; border-top: 2px solid #EA580C; }
                  .footer { text-align: center; margin-top: 20px; color: #999; font-size: 12px; }
                  @media print { body { padding: 0; } .no-print { display: none; } }
                </style>
              </head>
              <body onload="window.print(); window.onafterprint = () => window.close();">
                <div class="header">
                  <div class="logo">Ungkepan Sn</div>
                  <div class="order-code">Pesanan: ${order.order_code}</div>
                </div>
                <div class="section">
                  <div class="section-title">Detail Pemesan</div>
                  <dl>
                    <div class="row"><dt>Nama</dt><dd>${order.customerName}</dd></div>
                    <div class="row"><dt>Telepon</dt><dd>${order.phone}</dd></div>
                    <div class="row"><dt>Alamat</dt><dd>${order.address}, ${order.city}</dd></div>
                  </dl>
                </div>
                <div class="section">
                  <div class="section-title">Item Pesanan</div>
                  <div class="items">
                    ${order.items.map((item: any) => {
                      const it = item as any
                      const name = it.product?.name || it.product_name || 'Produk'
                      const price = Number(it.product?.price ?? it.product_price ?? 0)
                      const qty = it.quantity
                      return `<div class="item"><span class="item-name">${name}</span><span class="item-qty">x${qty}</span><span class="item-price">Rp ${(price * qty).toLocaleString('id-ID')}</span></div>`
                    }).join('')}
                  </div>
                </div>
                <div class="section">
                  <div class="section-title">Pembayaran & Pengiriman</div>
                  <dl>
                    <div class="row"><dt>Pembayaran</dt><dd>${paymentLabel}</dd></div>
                    <div class="row"><dt>Pengiriman</dt><dd>${shippingLabel}</dd></div>
                  </dl>
                </div>
                <div class="total">Total: Rp ${order.total.toLocaleString('id-ID')}</div>
                <div class="footer">
                  <p>Tanggal: ${date}</p>
                  <p>Terima kasih telah berbelanja di Ungkepan Sn!</p>
                </div>
              </body>
              </html>
            `)
            printWindow.document.close()
          }}
          className="inline-flex items-center justify-center gap-2 px-7 py-2.5 text-base font-bold text-white bg-[#EA580C] hover:bg-[#d94e0b] rounded-[10px] transition-colors"
        >
          Cetak Struk
        </button>
      </div>
    </div>
  )
}
