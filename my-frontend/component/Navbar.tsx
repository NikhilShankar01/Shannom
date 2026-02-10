import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-10 left-2 w-full z-50 bg-black/40 backdrop-blur-md ">
      <div className="max-w-7xl mx-auto px-4 py-10 flex items-center justify-between">
        
        {/* Logo + Brand */}
        <Link href="/" className="flex items-center gap-3">
          <img
            src="/assets/banner.jpeg"
            alt="Shannom Logo"
            width={100}
            height={100}
            className=" border-2 rounded-2xl  h-9 w-9 object-contain "
          />
          <span className="text-white font-bold text-xl ">
            Shannom<span className="text-blue-400">.ai</span>
          </span>
        </Link>

        {/* Menu */}
        <ul className="flex gap-6 text-white text-sm">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/industries">Industries</Link></li>
          <li><Link href="/services">Services</Link></li>
          <li><Link href="/about">About</Link></li>
          <li><Link href="/contact">Contact Us</Link></li>
        </ul>
      </div>
    </nav>
  );
}
