import Link from "next/link";

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="p-8 flex justify-between items-center absolute top-0 w-full z-10">
        <Link href="/" className="text-2xl font-bold font-display text-on-background tracking-tight">
          The Modern Hearth
        </Link>
        <Link href="/market" className="font-body font-bold text-on-surface hover:text-primary transition-colors">
          Return to Market
        </Link>
      </header>

      <main className="grow flex items-center justify-center p-6 mt-16">
        <div className="w-full max-w-6xl bg-surface-lowest rounded-4xl shadow-ambient overflow-hidden flex flex-col md:flex-row min-h-175">
          
          {/* Left Side - Image Showcase */}
          <div className="w-full md:w-1/2 relative bg-surface-dim hidden md:block">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDETzrEf26nuz131BB89O-WZOZQj5GVoHC9VUZ7MJ7j4AvG3qvX3pntuDiigcQrb5mNRuzgJaIb9_3fO0lVS_yU1S9jHWLAndKoHraOLn_u2y14ZXc82ZtMzpWTiKhyRWm_xbDmHx8ECbaoToSTSKHXO1UXzHwmktv6mnQ0dWC5tTkY2nYpBC-d9GtjbWQCb1P1HnrRKjRhR4PdQud-S-qZqgxHJM2yr0w7qr4GENrI_v3aESz--7Xc9iEIH39yv8svWXN2P2UJ-UtK" 
              alt="Heritage Spices" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/20"></div>
            <div className="absolute bottom-12 left-12 right-12 z-10">
              <span className="px-3 py-1 bg-secondary text-secondary-foreground text-xs font-bold font-display tracking-widest rounded-full mb-4 inline-block">HERITAGE FIRST</span>
              <h2 className="text-5xl font-display font-black text-white leading-tight mb-4">Savor the essence of our origins.</h2>
              <p className="text-white/90 font-body text-lg">Connecting you to the finest curated grains and spices from the heart of the continent.</p>
            </div>
          </div>

          {/* Right Side - Static Form UI */}
          <div className="w-full md:w-1/2 flex items-center justify-center p-8 lg:p-16 bg-surface-lowest relative">
            <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none"></div>
            
            <div className="w-full max-w-md relative z-10">
              <h1 className="font-display text-4xl font-black text-on-background mb-2">Welcome Back</h1>
              <p className="font-body text-on-surface mb-8">Continue your culinary journey with the finest ingredients.</p>

              <form className="space-y-5">
                <div>
                  <label className="block font-body font-bold text-on-background mb-1 text-sm">Email Address</label>
                  <input type="email" placeholder="name@heritage.com" className="w-full bg-surface-low border-none rounded-xl px-4 py-3 text-on-background focus:ring-2 focus:ring-primary font-body outline-none" />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-1">
                     <label className="block font-body font-bold text-on-background text-sm">Password</label>
                     <Link href="#" className="text-tertiary-container text-xs font-bold hover:text-tertiary transition-colors">Forgot Password?</Link>
                  </div>
                  <input type="password" placeholder="••••••••" className="w-full bg-surface-low border-none rounded-xl px-4 py-3 text-on-background focus:ring-2 focus:ring-primary font-body outline-none" />
                </div>
                
                {/* Fake Submit - Routes directly to Account for demo purposes */}
                <Link href="/account" className="w-full bg-primary hover:bg-primary-container text-white font-display font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-primary/20 flex justify-center items-center gap-2 mt-4 text-center">
                  Sign In to The Hearth <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </Link>
              </form>

              <div className="mt-8 flex items-center gap-4">
                <div className="grow h-px bg-outline-variant/30"></div>
                <span className="text-on-surface text-xs font-body uppercase tracking-wider">Or continue with</span>
                <div className="grow h-px bg-outline-variant/30"></div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-6">
                <button className="border border-outline-variant/50 hover:bg-surface-low text-on-background font-bold font-body py-3 rounded-xl transition-colors flex justify-center items-center gap-2">
                  <span className="material-symbols-outlined text-[20px]">g_mobiledata</span> Google
                </button>
                <button className="border border-outline-variant/50 hover:bg-surface-low text-on-background font-bold font-body py-3 rounded-xl transition-colors flex justify-center items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">facebook</span> Facebook
                </button>
              </div>

              <p className="text-center mt-8 font-body text-sm text-on-surface">
                New to The Modern Hearth? <Link href="/sign-up" className="text-tertiary font-bold hover:text-tertiary-container transition-colors">Join the community</Link>
              </p>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}