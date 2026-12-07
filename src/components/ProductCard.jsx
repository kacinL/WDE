import { Link } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'
import { ProductImage } from './ProductArt'
import { StarRating } from './ui'
import { getCategory } from '../data/products'
import { formatRupiah } from '../utils/format'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'

// Product card: foto, nama, kategori, rating bintang, harga — dipakai di Homepage & Shop
export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const notify = useToast()

  const quickAdd = (e) => {
    e.preventDefault()
    addItem(product.id, product.colors[0].name, 1)
    notify(`${product.name} ditambahkan ke keranjang`)
  }

  return (
    <Link
      to={`/produk/${product.slug}`}
      className="group card flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-card-hover"
    >
      <div className="relative aspect-square overflow-hidden bg-cream-200">
        <ProductImage product={product} className="h-full w-full transition duration-500 group-hover:scale-105" />
        <button
          onClick={quickAdd}
          className="absolute right-3 bottom-3 flex size-10 items-center justify-center rounded-full bg-terracotta-500 text-white opacity-0 shadow-card transition group-hover:opacity-100 hover:bg-terracotta-600 focus:opacity-100"
          aria-label={`Tambah ${product.name} ke keranjang`}
        >
          <ShoppingBag className="size-[18px]" strokeWidth={1.5} />
        </button>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-medium tracking-wide text-olive-600 uppercase">{getCategory(product.category)?.name}</p>
        <h3 className="mt-1 line-clamp-2 font-serif text-base leading-snug font-semibold text-ink sm:text-lg">{product.name}</h3>
        <div className="mt-2">
          <StarRating value={product.rating} size="size-3.5" count={product.reviews} />
        </div>
        <p className="price mt-auto pt-3 text-base">{formatRupiah(product.price)}</p>
      </div>
    </Link>
  )
}
