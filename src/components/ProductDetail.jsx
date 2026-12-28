import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, Heart, MessageCircle, Minus, Plus, ShieldCheck, Sparkles } from 'lucide-react'
import { ProductCard } from './Storefront'
import { products } from '../data/products'

const money = (amount) => `₹${amount.toLocaleString('en-IN')}`
const waLink = (message) => `https://wa.me/919876543210?text=${encodeURIComponent(message)}`

export default function ProductDetail({ wishlist, onWishlist, onAdd }) {
  const { id } = useParams()
  const product = products.find((item) => item.id === id)
  const [imageIndex, setImageIndex] = useState(0)
  const [size, setSize] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [notice, setNotice] = useState('')

  if (!product) return <main className="not-found"><p className="eyebrow">A LITTLE MIX-UP</p><h1>We can’t find that piece.</h1><Link className="button button-dark" to="/">Back to the collection <ArrowRight size={16} /></Link></main>

  const enquire = () => {
    if (!size) { setNotice('Choose your size first, and we’ll take it from there.'); return }
    window.open(waLink(`Hello VASTRA! I’m interested in the ${product.name} in size ${size} (${money(product.price)}). Could you tell me more?`), '_blank', 'noopener,noreferrer')
  }
  const addBag = () => {
    if (!size) { setNotice('Choose your size first, and then add it to your demo bag.'); return }
    onAdd(product, size, quantity)
    setNotice(`${product.name} · size ${size} added to your demo bag.`)
  }

  return <main className="detail-page"><div className="detail-breadcrumb"><Link to="/"><ArrowLeft size={15} /> Back to the collection</Link><span>Home / {product.category} / {product.name}</span></div><div className="detail-layout">
    <div className="detail-gallery"><div className="detail-main-image"><img src={product.gallery[imageIndex]} alt={product.name} onError={(e) => { e.currentTarget.src = product.image }} /><span className="product-badge">{product.badge || 'VASTRA favourite'}</span><button className={`heart-button detail-heart ${wishlist.includes(product.id) ? 'active' : ''}`} onClick={() => onWishlist(product.id)} aria-label="Toggle wishlist"><Heart size={19} fill={wishlist.includes(product.id) ? 'currentColor' : 'none'} /></button></div><div className="detail-thumbnails">{product.gallery.map((img, i) => <button key={img} className={imageIndex === i ? 'active' : ''} onClick={() => setImageIndex(i)} aria-label={`View product image ${i + 1}`}><img src={img} alt="" /></button>)}</div></div>
    <div className="detail-info"><p className="eyebrow">{product.category.toUpperCase()} · {product.type.toUpperCase()}</p><h1>{product.name}</h1><div className="detail-price"><b>{money(product.price)}</b>{product.originalPrice && <><del>{money(product.originalPrice)}</del><span>{Math.round((1 - product.price / product.originalPrice) * 100)}% off</span></>}</div><p className="detail-demo-note"><Sparkles size={14} /> Illustrative demo price · no purchase will be made</p><p className="detail-description">{product.description}</p><div className="detail-option"><div className="option-title"><b>Choose your size</b><button onClick={() => setNotice('Our team would be happy to help with sizing over WhatsApp.')}>Size guide</button></div><div className="size-options">{product.sizes.map((item) => <button key={item} className={size === item ? 'selected' : ''} onClick={() => { setSize(item); setNotice('') }}>{item}</button>)}</div></div><div className="detail-option color-option"><span className="option-title"><b>Colour</b><span>{product.colours[0]}</span></span><div className="color-list">{product.colours.map((color, i) => <span className={`color-dot color-${i}`} title={color} key={color} />)}</div></div><div className="detail-purchase"><div className="quantity-picker"><button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity"><Minus size={14} /></button><span>{quantity}</span><button onClick={() => setQuantity(quantity + 1)} aria-label="Increase quantity"><Plus size={14} /></button></div><button className="button button-dark add-bag" onClick={addBag}>Add to demo bag <ArrowRight size={16} /></button></div>{notice && <p role="status" className={`detail-notice ${notice.includes('added') ? 'is-success' : ''}`}>{notice.includes('added') && <Check size={15} />}{notice}</p>}<a className="button whatsapp-detail" href={size ? waLink(`Hello VASTRA! I’m interested in the ${product.name} in size ${size} (${money(product.price)}). Could you tell me more?`) : undefined} onClick={(e) => { e.preventDefault(); enquire() }}><MessageCircle size={17} /> Enquire on WhatsApp</a><p className="detail-wa-hint">We’ll help with availability, styling and sizing.</p><div className="detail-perks"><div><ShieldCheck size={17} /><span>Quality checked<br /><small>Picked with care</small></span></div><div><Sparkles size={17} /><span>Easy, friendly help<br /><small>Just a message away</small></span></div></div><div className="detail-description-foot">VASTRA is a fictional boutique website demo. Product details, availability and pricing are sample content only.</div></div>
  </div><section className="related-section"><div className="section-heading"><div><p className="eyebrow">YOU MIGHT LIKE THESE</p><h2>More to fall for.</h2></div><Link className="text-link" to="/">Explore the collection <ArrowRight size={16} /></Link></div><div className="product-grid">{products.filter((item) => item.id !== product.id).slice(0, 4).map((item) => <ProductCard key={item.id} product={item} isWishlisted={wishlist.includes(item.id)} onWishlist={onWishlist} onAdd={onAdd} />)}</div></section></main>
}
