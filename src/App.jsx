import { useState } from "react"
const slides = [
  { type: "sale" },
  { type: "photo", image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=80", title: "Women Collection" },
  { type: "photo", image: "https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=1600&q=80", title: "Men Collection" },
  { type: "photo", image: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1600&q=80", title: "New Arrivals" },
  { type: "photo", image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=1600&q=80", title: "The Winter Edit" },
]
 function App() {
  const [current, setCurrent] = useState(0)
  const products = [
  { id: 1, name: "Embroidered Kurti", price: "Rs. 4,999", image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=700&q=80" },
  { id: 2, name: "Classic White Shirt", price: "Rs. 3,499", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=700&q=80" },
  { id: 3, name: "Denim Jacket", price: "Rs. 6,999", image: "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?auto=format&fit=crop&w=700&q=80" },
  { id: 4, name: "Summer Dress", price: "Rs. 5,499", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=80" },
]
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <div className="bg-black py-2 text-center text-xs tracking-widest text-white">
        FREE DELIVERY ON ORDERS OVER RS. 5,000
      </div>

      <header className="flex items-center justify-between border-b px-6 py-4 lg:px-12">
        <nav className="hidden gap-6 text-sm font-medium lg:flex">
          <a href="#">New In</a>
          <a href="#">Women</a>
          <a href="#">Men</a>
          <a href="#">Kids</a>
          <a href="#">Sale</a>
        </nav>

        <h1 className="text-5xl font-bold tracking-tight">N.</h1>

        <div className="flex gap-5 text-sm font-medium">
          <a href="#">Search</a>
          <a href="#">Account</a>
          <a href="#">Bag (0)</a>
        </div>
      </header>
     <section className="relative">
  {slides[current].type === "sale" ? (
    <div className="flex h-[70vh] flex-col items-center justify-center bg-neutral-950 px-6 text-center text-white">
      <p className="text-sm tracking-[0.4em] text-amber-400">NEW YEAR SALE</p>
      <h2 className="mt-4 text-5xl font-extrabold lg:text-7xl">WINTER CLEARANCE</h2>
      <p className="mt-4 text-6xl font-extrabold text-amber-400 lg:text-8xl">UPTO 50% OFF</p>
      <p className="mt-4 tracking-widest">31ST DEC - 5TH JAN</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href="#" className="border border-white px-5 py-2 text-xs font-semibold tracking-widest hover:bg-white hover:text-black">UNSTITCHED</a>
        <a href="#" className="border border-white px-5 py-2 text-xs font-semibold tracking-widest hover:bg-white hover:text-black">READY TO WEAR</a>
        <a href="#" className="border border-white px-5 py-2 text-xs font-semibold tracking-widest hover:bg-white hover:text-black">KIDS</a>
        <a href="#" className="border border-white px-5 py-2 text-xs font-semibold tracking-widest hover:bg-white hover:text-black">FRAGRANCE</a>
      </div>
    </div>
  ) : (
    <div className="relative">
      <img src={slides[current].image} alt={slides[current].title} className="h-[70vh] w-full object-cover" />
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/30 text-center text-white">
        <p className="text-sm tracking-[0.3em]">NEW SEASON</p>
        <h2 className="mt-3 text-5xl font-bold lg:text-7xl">{slides[current].title}</h2>
        <a href="#" className="mt-6 bg-white px-8 py-3 text-sm font-semibold tracking-widest text-black">SHOP NOW</a>
      </div>
    </div>
  )}

  <button onClick={() => setCurrent(current === 0 ? slides.length - 1 : current - 1)} className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 px-4 py-3 text-xl text-white">‹</button>
  <button onClick={() => setCurrent(current === slides.length - 1 ? 0 : current + 1)} className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 px-4 py-3 text-xl text-white">›</button>
</section>
<section className="mx-auto max-w-7xl px-6 py-14 lg:px-12">
  <h2 className="text-center text-3xl font-bold tracking-wide">Shop by Category</h2>

  <div className="mt-10 grid gap-6 md:grid-cols-3">
    <a href="#" className="group relative overflow-hidden">
      <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80" alt="Women" className="h-96 w-full object-cover transition duration-500 group-hover:scale-105" />
      <span className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-white px-6 py-2 text-sm font-semibold tracking-widest">WOMEN</span>
    </a>

    <a href="#" className="group relative overflow-hidden">
      <img src="https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=800&q=80" alt="Men" className="h-96 w-full object-cover transition duration-500 group-hover:scale-105" />
      <span className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-white px-6 py-2 text-sm font-semibold tracking-widest">MEN</span>
    </a>

    <a href="#" className="group relative overflow-hidden">
      <img src="https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=800&q=80" alt="Kids" className="h-96 w-full object-cover transition duration-500 group-hover:scale-105" />
      <span className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-white px-6 py-2 text-sm font-semibold tracking-widest">KIDS</span>
    </a>
  </div>
</section>
<section className="mx-auto max-w-7xl px-6 pb-16 lg:px-12">
  <h2 className="text-center text-3xl font-bold tracking-wide">New Arrivals</h2>

  <div className="mt-10 grid grid-cols-2 gap-6 lg:grid-cols-4">
    {products.map((product) => (
      <div key={product.id}>
        <img src={product.image} alt={product.name} className="h-80 w-full object-cover" />
        <h3 className="mt-3 text-sm font-medium">{product.name}</h3>
        <p className="mt-1 text-sm text-neutral-600">{product.price}</p>
        <button className="mt-3 w-full border border-black py-2 text-xs font-semibold tracking-widest hover:bg-black hover:text-white">
          ADD TO BAG
        </button>
      </div>
    ))}
  </div>
</section>
<footer className="bg-black px-6 py-14 text-white lg:px-12">
  <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-4">
    <div>
      <h2 className="text-4xl font-bold">N.</h2>
      <p className="mt-3 text-sm text-neutral-400">Everyday elegance, made for you.</p>
    </div>

    <div>
      <h3 className="text-sm font-semibold tracking-widest">SHOP</h3>
      <ul className="mt-4 space-y-2 text-sm text-neutral-400">
        <li>Women</li>
        <li>Men</li>
        <li>Kids</li>
        <li>Sale</li>
      </ul>
    </div>

    <div>
      <h3 className="text-sm font-semibold tracking-widest">HELP</h3>
      <ul className="mt-4 space-y-2 text-sm text-neutral-400">
        <li>Track Order</li>
        <li>Returns</li>
        <li>Size Guide</li>
        <li>Contact Us</li>
      </ul>
    </div>

    <div>
      <h3 className="text-sm font-semibold tracking-widest">NEWSLETTER</h3>
      <p className="mt-4 text-sm text-neutral-400">New collections ki khabar sab se pehle pao.</p>
      <div className="mt-4 flex">
        <input type="email" placeholder="Your email" className="w-full bg-white px-3 py-2 text-sm text-black outline-none" />
        <button className="bg-white px-4 text-sm font-semibold text-black">Join</button>
      </div>
    </div>
  </div>

  <p className="mx-auto mt-12 max-w-7xl border-t border-neutral-800 pt-6 text-xs text-neutral-500">
    © 2026 N. All rights reserved.
  </p>
</footer>
    </div>
  )
}

export default App