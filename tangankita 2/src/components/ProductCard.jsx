import { Link } from 'react-router-dom'
import { ProductImage } from './ProductArt'
import { StarRating } from './ui'
import { getCategory } from '../data/products'
import { formatRupiah } from '../utils/format'

// Product card: foto, nama, kategori, rating bintang, harga — dipakai di Homepage & Shop
export default function ProductCard({ product }) {
  return (
    <Link to={`/produk/${product.slug}`} className="card flex flex-col overflow-hidden">
      <div className="aspect-square overflow-hidden bg-cream-200">
        <ProductImage product={product} className="h-full w-full" />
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
