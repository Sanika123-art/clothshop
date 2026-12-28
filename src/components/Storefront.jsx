import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, Heart, Instagram, MapPin, Menu, MessageCircle, MoveUpRight, Phone, Search, ShoppingBag, Sparkles, Star, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { categories, products } from '../data/products'

const waLink = (message) => `https://wa.me/919876543210?text=${encodeURIComponent(message)}`
const money = (amount) => `₹${amount.toLocaleString('en-IN')}`

function SafeImage({ src, alt, className = '', loading = 'lazy' }) {
  const [useFallback, setUseFallback] = useState(false)
  const [failed, setFailed] = useState(false)
  const fallbackSrc = 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80'
  return failed
    ? <div className={`image-fallback ${className}`} role="img" aria-label={alt}><span>VASTRA</span></div>
    : <img src={useFallback ? fallbackSrc : src} alt={alt} className={className} loading={loading} onError={() => useFallback ? setFailed(true) : setUseFallback(true)} />
}

export function Header({ cartCount, onCart, wishlistCount }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchValue, setSearchValue] = useState('')
  const links = [['Home', '#home'], ['Shop', '#new-arrivals'], ['Women', '#categories'], ['Men', '#categories'], ['Collections', '#bestsellers'], ['About', '#about'], ['Contact', '#contact']]
  const scrollTo = (href) => {
    setMenuOpen(false)
    if (href === '#home') window.scrollTo({ top: 0, behavior: 'smooth' })
    else document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }
  const matches = searchValue.trim()
    ? products.filter((p) => p.name.toLowerCase().includes(searchValue.toLowerCase()))
    : []

  return (
    <header className="site-header">
      <div className="announcement"><span>Thoughtful style, right here in Malvan</span><span className="announcement-right">Complimentary styling advice <ArrowRight size={13} /></span></div>
      <div className="nav-wrap">
        <button className="icon-btn mobile-menu" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <a className="brand" href="#home" onClick={(event) => { event.preventDefault(); scrollTo('#home') }}>
          <span className="brand-name">VASTRA<span className="brand-dot">.</span></span><span className="brand-sub">FASHION STUDIO</span>
        </a>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {links.map(([label, href]) => <a key={label} href={href} onClick={(e) => { e.preventDefault(); scrollTo(href) }}>{label}</a>)}
        </nav>
        <div className="nav-actions">
          <button className="icon-btn search-toggle" aria-label="Search products" onClick={() => setSearchOpen(!searchOpen)}><Search size={19} /></button>
          <button className="icon-btn wishlist-indicator" aria-label={`${wishlistCount} items in wishlist`} onClick={() => scrollTo('#new-arrivals')}><Heart size={19} />{wishlistCount > 0 && <span className="icon-count">{wishlistCount}</span>}</button>
          <button className="icon-btn bag-button" aria-label={`Open bag, ${cartCount} items`} onClick={onCart}><ShoppingBag size={19} /><span className="icon-count">{cartCount}</span></button>
          <a className="nav-whatsapp" href={waLink('Hello VASTRA! I would love to know more about your collection.')} target="_blank" rel="noreferrer"><MessageCircle size={16} /> <span>WhatsApp us</span></a>
        </div>
      </div>
      <AnimatePresence>
        {searchOpen && <motion.div className="search-panel" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
          <div className="search-inner"><Search size={18} /><input autoFocus placeholder="Search our collection..." value={searchValue} onChange={(e) => setSearchValue(e.target.value)} /><button className="icon-btn" onClick={() => { setSearchOpen(false); setSearchValue('') }} aria-label="Close search"><X size={18} /></button></div>
          {!!searchValue && <div className="search-results">{matches.length ? matches.map((product) => <Link key={product.id} to={`/product/${product.id}`} onClick={() => setSearchOpen(false)}><SafeImage src={product.image} alt="" /><span>{product.name}</span><b>{money(product.price)}</b><ArrowUpRight size={15} /></Link>) : <p>No pieces found. Try another search.</p>}</div>}
        </motion.div>}
      </AnimatePresence>
    </header>
  )
}

export function ProductCard({ product, isWishlisted, onWishlist, onAdd }) {
  return (
    <motion.article className="product-card" layout whileHover={{ y: -4 }} transition={{ duration: 0.25 }}>
      <div className="product-photo">
        <Link to={`/product/${product.id}`} aria-label={`View ${product.name}`}><SafeImage src={product.image} alt={product.name} /></Link>
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button className={`heart-button ${isWishlisted ? 'active' : ''}`} aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'} onClick={() => onWishlist(product.id)}><Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'} /></button>
        <div className="quick-actions">
          <button onClick={() => onAdd(product)}><ShoppingBag size={15} /> Add to bag</button>
          <Link to={`/product/${product.id}`}><span>Quick view</span><ArrowUpRight size={15} /></Link>
        </div>
      </div>
      <div className="product-info">
        <div className="product-name-line"><Link to={`/product/${product.id}`} className="product-name">{product.name}</Link><span className="product-category">{product.category}</span></div>
        <div className="product-price"><strong>{money(product.price)}</strong>{product.originalPrice && <del>{money(product.originalPrice)}</del>}{product.originalPrice && <span>{Math.round((1 - product.price / product.originalPrice) * 100)}% off</span>}</div>
        <div className="product-bottom"><span>Sizes {product.sizes.join(' · ')}</span><a href={waLink(`Hello VASTRA! I’m interested in the ${product.name} (${money(product.price)}). Is it available?`)} target="_blank" rel="noreferrer" aria-label={`Enquire about ${product.name} on WhatsApp`}><MessageCircle size={14} /> Enquire</a></div>
      </div>
    </motion.article>
  )
}

function SectionHeading({ eyebrow, title, copy, link, onClick }) {
  return <div className="section-heading"><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{copy && <p className="section-copy">{copy}</p>}</div>{link && <button className="text-link" onClick={onClick}>{link}<ArrowRight size={16} /></button>}</div>
}

export function Home({ wishlist, onWishlist, onAdd }) {
  const [filter, setFilter] = useState('All')
  const [sort, setSort] = useState('featured')
  const [galleryIndex, setGalleryIndex] = useState(null)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', message: '' })
  const visibleProducts = products.filter((p) => filter === 'All' || p.category === filter || p.type === filter)
    .sort((a, b) => sort === 'low' ? a.price - b.price : sort === 'high' ? b.price - a.price : 0)
  const scrollToShop = () => document.querySelector('#new-arrivals')?.scrollIntoView({ behavior: 'smooth' })
  const gallery = [
    { src: 'photo-1490481651871-ab68de25d43d', className: 'gallery-tall', label: 'A closer look at beautiful details' },
    { src: 'photo-1441986300917-64674bd600d8', className: 'gallery-wide', label: 'A welcoming boutique interior' },
    { src: 'photo-1558769132-cb1aea458c5e', className: '', label: 'Thoughtful everyday style' },
    { src: 'photo-1483985988355-763728e1935b', className: '', label: 'The new season, in full colour' },
  ]

  return (
    <main>
      <section id="home" className="hero">
        <div className="hero-image"><SafeImage src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=2200&q=90" alt="Fashion campaign featuring a woman in an elegant contemporary outfit" loading="eager" /></div>
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="hero-kicker"><span /> VASTRA, MALVAN — EST. WITH LOVE</p>
          <h1>Discover your style.<br /><em>Define your identity.</em></h1>
          <p className="hero-description">Thoughtfully curated fashion for every occasion, every mood and every moment.</p>
          <div className="hero-actions"><button className="button button-light" onClick={scrollToShop}>Explore collection <ArrowRight size={16} /></button><button className="button button-outline-light" onClick={scrollToShop}>Shop now <MoveUpRight size={15} /></button></div>
          <span className="hero-note">STYLE THAT SPEAKS FOR YOU.</span>
        </div>
        <div className="hero-bottom"><span>01 — 04</span><span className="hero-scroll"><ArrowDown size={14} /> SCROLL TO EXPLORE</span><span>NEW SEASON · 2025</span></div>
      </section>

      <section className="intro-strip"><span className="intro-spark"><Sparkles size={16} /></span><p>Good style feels like <em>you.</em> We’re here to help you find it.</p><span className="intro-place">MALVAN · SINDHUDURG</span></section>

      <section id="categories" className="section categories-section">
        <SectionHeading eyebrow="A LITTLE SOMETHING FOR EVERYONE" title="Find your kind of beautiful." copy="Pieces to feel good in, whatever the day has in mind." link="View all pieces" onClick={scrollToShop} />
        <div className="category-grid">{categories.map((category, i) => <button className={`category-card category-${i + 1}`} key={category.name} onClick={() => { setFilter(category.filter); scrollToShop() }}>
          <SafeImage src={category.image} alt={category.name} /><span className="category-overlay" /><span className="category-index">{category.index} / 06</span><span className="category-caption"><span>{category.name}</span><ArrowUpRight size={18} /></span>
        </button>)}</div>
      </section>

      <section id="new-arrivals" className="section new-arrivals">
        <SectionHeading eyebrow="FRESH FROM THE STUDIO" title="New things to love." copy="Meet the pieces we can’t stop talking about." />
        <div className="product-controls">
          <div className="filter-tabs" role="group" aria-label="Filter products">{['All', 'Women', 'Men', 'Ethnic', 'Western', 'Traditional'].map((item) => <button key={item} className={filter === item ? 'selected' : ''} onClick={() => setFilter(item)}>{item}</button>)}</div>
          <label className="sort-control"><span>Sort by</span><select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products"><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label>
        </div>
        <p className="demo-disclaimer"><Sparkles size={13} /> DEMO COLLECTION · All styles, sizes and prices shown are illustrative.</p>
        <motion.div layout className="product-grid">{visibleProducts.map((product) => <ProductCard key={product.id} product={product} isWishlisted={wishlist.includes(product.id)} onWishlist={onWishlist} onAdd={onAdd} />)}</motion.div>
        {!visibleProducts.length && <div className="empty-products">More lovely things coming soon. <button onClick={() => setFilter('All')}>See everything instead</button></div>}
        <div className="center-link"><button className="button button-outline" onClick={() => { setFilter('All'); document.querySelector('#new-arrivals')?.scrollIntoView({ behavior: 'smooth' }) }}>Discover the collection <ArrowRight size={16} /></button></div>
      </section>

      <section className="campaign">
        <SafeImage src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=2000&q=85" alt="Confident fashion model in a timeless contemporary outfit" />
        <div className="campaign-overlay" /><div className="campaign-content"><p className="eyebrow light-eyebrow">A FEEL-GOOD KIND OF FASHION</p><h2>Everyday fashion.<br /><em>Extraordinary confidence.</em></h2><p>Wear what feels right. Make every day your own.</p><button className="button button-light" onClick={scrollToShop}>Shop the collection <ArrowRight size={16} /></button></div>
        <span className="campaign-caption">VASTRA · THE EVERYDAY EDIT</span>
      </section>

      <section id="bestsellers" className="section bestsellers">
        <SectionHeading eyebrow="THE ONES YOU COME BACK TO" title="Loved, for a reason." copy="A few VASTRA favourites, chosen to be worn on repeat." link="Shop all favourites" onClick={scrollToShop} />
        <div className="product-grid bestseller-grid">{[products[0], products[2], products[3], products[5]].map((product) => <ProductCard key={product.id} product={product} isWishlisted={wishlist.includes(product.id)} onWishlist={onWishlist} onAdd={onAdd} />)}</div>
      </section>

      <section className="promise-section"><div className="section promise-inner"><div className="promise-heading"><p className="eyebrow">THE VASTRA DIFFERENCE</p><h2>Shopping should<br /><em>feel this good.</em></h2><p>Good clothes are only part of it. It’s how you feel when you find the right thing that matters.</p></div><div className="promise-grid">
        {[
          ['01', 'Made to feel lovely', 'Comfort-first fabrics and thoughtful details you’ll notice every time you wear them.'],
          ['02', 'Fresh, always', 'New-season finds and timeless favourites, hand-picked with a little extra care.'],
          ['03', 'Style for real life', 'Beautiful pieces at feel-good prices, for every day and every kind of occasion.'],
          ['04', 'A friendly hello', 'Real people, helpful advice and easy WhatsApp enquiries whenever you need us.'],
        ].map(([number, title, text]) => <article className="promise-item" key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}
      </div></div></section>

      <section id="about" className="section about-section"><div className="about-image-wrap"><SafeImage src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1300&q=85" alt="Warm and inviting fashion boutique interior" /><span className="image-note">A LITTLE CORNER OF MALVAN</span><div className="about-seal"><span>GOOD STYLE<br />GOOD FEELING</span><Sparkles size={17} /></div></div><div className="about-copy"><p className="eyebrow">A NOTE FROM OUR STUDIO</p><h2>Fashion meets<br /><em>your lifestyle.</em></h2><p className="about-lead">We believe getting dressed should feel less like a decision and more like a little joy.</p><p>VASTRA is a fictional neighbourhood fashion studio imagined for Malvan — a welcoming place for thoughtfully chosen styles, friendly advice and finds that feel like you. From everyday cottons to occasion-ready pieces, we bring together quality, affordability and a point of view that’s always personal.</p><p>Come as you are. Leave feeling a little more yourself.</p><button className="text-link" onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}>Come say hello <ArrowRight size={16} /></button><span className="signature">With love, <em>Team VASTRA</em></span></div></section>

      <section className="gallery-section"><div className="section"><SectionHeading eyebrow="LIFE AT VASTRA" title="A little look around." copy="Good fabrics, happy details and a space that feels like you." /><div className="gallery-grid">{gallery.map((item, index) => <button className={`gallery-image ${item.className}`} key={item.src} onClick={() => setGalleryIndex(index)} aria-label={`View image: ${item.label}`}><SafeImage src={`https://images.unsplash.com/${item.src}?auto=format&fit=crop&w=1200&q=85`} alt={item.label} /><span className="gallery-zoom"><ArrowUpRight size={18} /></span></button>)}</div><p className="demo-disclaimer gallery-disclaimer">A glimpse of the VASTRA studio · Imagery shown for this illustrative demo.</p></div></section>

      <section className="testimonials"><div className="section"><p className="eyebrow">KIND WORDS, IMAGINED</p><h2>It’s a lovely feeling.</h2><div className="testimonial-grid">{[
        ['“The kind of pieces you reach for again and again. Everything feels so thoughtfully chosen.”', 'Aarohi P.', 'Malvan'],
        ['“Found an outfit I felt completely myself in. The personal touch made all the difference.”', 'Mitali R.', 'Kudal'],
        ['“Easy, beautiful and so welcoming. VASTRA just gets what everyday style should feel like.”', 'Nisha K.', 'Devgad'],
      ].map(([quote, name, place]) => <article className="testimonial-card" key={name}><div className="stars" aria-label="Sample five-star rating">{[1, 2, 3, 4, 5].map((n) => <Star size={13} fill="currentColor" key={n} />)}</div><blockquote>{quote}</blockquote><div className="quote-person"><span className="quote-avatar">{name.charAt(0)}</span><span><b>{name}</b><small>{place} · Sample demo testimonial</small></span></div></article>)}</div><p className="testimonial-note">These are fictional sample testimonials created for demonstration purposes. They are not verified customer reviews.</p></div></section>

      <section id="contact" className="contact-section"><div className="section contact-layout"><div className="contact-copy"><p className="eyebrow">WE’RE RIGHT HERE</p><h2>Let’s find your<br /><em>next favourite.</em></h2><p>Questions, a little styling help, or just want to say hello? We’d love to hear from you.</p><div className="contact-detail"><MapPin size={18} /><span><b>Find our studio</b><small>Malvan, Sindhudurg, Maharashtra</small></span></div><div className="contact-detail"><Phone size={18} /><span><b>Give us a ring</b><small>+91 98765 43210 <i>· demo number</i></small></span></div><div className="contact-detail"><MessageCircle size={18} /><span><b>Write us a note</b><small>hello@vastrafashion.example <i>· demo email</i></small></span></div><a className="button button-dark" href={waLink('Hello VASTRA! I have a question about your collection.')} target="_blank" rel="noreferrer"><MessageCircle size={16} /> Chat with us on WhatsApp</a></div>
        <div className="contact-right"><div className="map-placeholder"><div className="map-grid" /><div className="map-pin"><MapPin size={20} fill="currentColor" /></div><div className="map-card"><b>VASTRA Fashion Studio</b><span>Malvan, Maharashtra</span></div><span className="map-caption">A PLACEHOLDER MAP · MALVAN</span></div><form className="contact-form" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); setForm({ name: '', phone: '', message: '' }) }}><h3>Leave us a little note.</h3><div className="form-row"><label>Your name<input required minLength="2" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="What should we call you?" /></label><label>Phone number<input type="tel" required minLength="8" maxLength="18" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91" /></label></div><label>Your message<textarea required minLength="5" rows="3" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us what’s on your mind..." /></label><div className="form-submit"><button className="button button-dark" type="submit">Send a note <ArrowRight size={15} /></button><span>Demo form · no message is sent</span></div>{submitted && <p className="form-success" role="status"><Check size={16} /> Thanks for reaching out! This demo form is working — no message was sent.</p>}</form></div>
      </div></section>

      <Footer />
      {galleryIndex !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery image" onClick={() => setGalleryIndex(null)}><button className="lightbox-close" onClick={() => setGalleryIndex(null)} aria-label="Close image"><X /></button><button className="lightbox-arrow prev" onClick={(e) => { e.stopPropagation(); setGalleryIndex((galleryIndex + gallery.length - 1) % gallery.length) }} aria-label="Previous image"><ChevronLeft /></button><SafeImage src={`https://images.unsplash.com/${gallery[galleryIndex].src}?auto=format&fit=crop&w=1600&q=90`} alt={gallery[galleryIndex].label} /><button className="lightbox-arrow next" onClick={(e) => { e.stopPropagation(); setGalleryIndex((galleryIndex + 1) % gallery.length) }} aria-label="Next image"><ChevronRight /></button><p>{gallery[galleryIndex].label}</p></div>}
    </main>
  )
}

export function Footer() {
  return <footer className="footer"><div className="footer-main"><div className="footer-brand"><a className="brand brand-footer" href="#home"><span className="brand-name">VASTRA<span className="brand-dot">.</span></span><span className="brand-sub">FASHION STUDIO</span></a><p>Thoughtful style, a friendly hello, and a little more you in every outfit.</p><div className="footer-social"><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17} /></a><a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook" className="facebook-letter">f</a><a href={waLink('Hello VASTRA!')} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={17} /></a></div></div><div className="footer-links"><h4>EXPLORE</h4><a href="#home">Home</a><a href="#new-arrivals">New arrivals</a><a href="#bestsellers">Best sellers</a><a href="#about">Our story</a></div><div className="footer-links"><h4>THE COLLECTION</h4><a href="#categories">Women’s wear</a><a href="#categories">Men’s wear</a><a href="#categories">Ethnic wear</a><a href="#categories">Accessories</a></div><div className="footer-links footer-contact"><h4>COME SAY HELLO</h4><span>Malvan, Sindhudurg,<br />Maharashtra, India</span><span>+91 98765 43210 <small>(demo)</small></span><a href={waLink('Hello VASTRA!')} target="_blank" rel="noreferrer">A little chat on WhatsApp <ArrowUpRight size={14} /></a></div></div><div className="footer-bottom"><span>© 2025 VASTRA Fashion Studio. A fictional brand for demonstration.</span><span>MADE WITH A LITTLE LOVE IN MALVAN <span className="footer-heart">♥</span></span></div></footer>
}

export function CartDrawer({ items, onClose, onRemove }) {
  return <div className="drawer-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}><motion.aside className="cart-drawer" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'tween', duration: 0.28 }} aria-label="Shopping bag">
    <div className="drawer-header"><div><p className="eyebrow">YOUR LITTLE EDIT</p><h2>Your bag <span>({items.length})</span></h2></div><button className="icon-btn" onClick={onClose} aria-label="Close bag"><X /></button></div>
    {items.length ? <><div className="drawer-items">{items.map((item, index) => <div className="drawer-item" key={`${item.id}-${index}`}><Link to={`/product/${item.id}`} onClick={onClose}><SafeImage src={item.image} alt={item.name} /></Link><div><Link to={`/product/${item.id}`} onClick={onClose} className="drawer-product-name">{item.name}</Link><small>Size: {item.size || 'Select on product page'}</small><b>{money(item.price)}</b><button onClick={() => onRemove(index)}>Remove</button></div></div>)}</div><div className="drawer-note"><Sparkles size={16} /><span>This is a demo shopping bag. No checkout or payment is available.</span></div><button className="button button-dark drawer-continue" onClick={onClose}>Continue exploring <ArrowRight size={16} /></button></> : <div className="empty-bag"><ShoppingBag size={28} /><h3>Your bag is taking a breather.</h3><p>Find something that feels like you.</p><button className="button button-dark" onClick={onClose}>Explore the collection <ArrowRight size={15} /></button></div>}
  </motion.aside></div>
}
