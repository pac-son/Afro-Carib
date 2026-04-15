import Link from "next/link";

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none z-0"></div>

      <main className="grow flex items-center justify-center p-6 relative z-10">
        <div className="w-full max-w-6xl bg-surface-lowest rounded-4xl shadow-ambient overflow-hidden flex flex-col md:flex-row min-h-187.5">
          
          {/* Left Side - Green Brand Block */}
          <div className="w-full md:w-1/2 bg-primary p-12 lg:p-16 flex-col justify-between hidden md:flex relative overflow-hidden">
            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-primary-container rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
            
            <Link href="/" className="text-2xl font-bold font-display text-white tracking-tight relative z-10">
              The Modern Hearth
            </Link>

            <div className="relative z-10 mb-12 mt-12">
              <h2 className="text-5xl font-display font-black text-white leading-tight mb-6">
                Join the <span className="text-secondary">Tribe</span>
              </h2>
              <p className="text-white/80 font-body text-lg max-w-md leading-relaxed">
                Step into a global kitchen where every grain tells a story. From the sun-soaked markets of Accra to the vibrant stalls of Kingston, your culinary journey begins here.
              </p>
              
              <div className="flex gap-4 mt-12">
                <div className="w-16 h-12 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm">
                  <span className="material-symbols-outlined text-secondary">restaurant_menu</span>
                </div>
                <div className="w-16 h-12 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm">
                  <span className="material-symbols-outlined text-secondary">local_shipping</span>
                </div>
                <div className="w-16 h-12 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm">
                  <span className="material-symbols-outlined text-secondary">auto_awesome</span>
                </div>
              </div>
            </div>
            
            <p className="text-white/40 text-xs font-body relative z-10">
              © 2024 The Modern Hearth. Curated Heritage Grains & Spices.
            </p>
          </div>

          {/* Right Side - Static Form UI */}
          <div className="w-full md:w-1/2 flex items-center justify-center p-8 lg:p-16 bg-surface-lowest">
            <div className="w-full max-w-md">
              <h1 className="font-display text-4xl font-black text-on-background mb-2">Create your account</h1>
              <p className="font-body text-on-surface mb-8">
                Already part of the heritage? <Link href="/sign-in" className="text-tertiary font-bold hover:text-tertiary-container transition-colors">Sign in here.</Link>
              </p>

              <form className="space-y-4">
                <div>
                  <label className="block font-body font-bold text-on-background mb-1 text-sm">Full Name</label>
                  <div className="relative">
                    <input type="text" placeholder="Kwame Mensah" className="w-full bg-surface-low border-none rounded-xl px-4 py-3 text-on-background focus:ring-2 focus:ring-primary font-body outline-none" />
                    <span className="material-symbols-outlined absolute right-4 top-3.5 text-on-surface/50 text-[18px]">person</span>
                  </div>
                </div>
                <div>
                  <label className="block font-body font-bold text-on-background mb-1 text-sm">Email Address</label>
                  <div className="relative">
                    <input type="email" placeholder="kwame@heritage.com" className="w-full bg-surface-low border-none rounded-xl px-4 py-3 text-on-background focus:ring-2 focus:ring-primary font-body outline-none" />
                    <span className="material-symbols-outlined absolute right-4 top-3.5 text-on-surface/50 text-[18px]">mail</span>
                  </div>
                </div>
                <div>
                  <label className="block font-body font-bold text-on-background mb-1 text-sm">Password</label>
                  <div className="relative">
                    <input type="password" placeholder="••••••••" className="w-full bg-surface-low border-none rounded-xl px-4 py-3 text-on-background focus:ring-2 focus:ring-primary font-body outline-none" />
                    <span className="material-symbols-outlined absolute right-4 top-3.5 text-on-surface/50 text-[18px]">lock</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 mt-6 mb-6">
                  <input type="checkbox" className="mt-1 w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary accent-primary" />
                  <p className="font-body text-xs text-on-surface leading-relaxed">
                    I'd love to receive recipes, heritage stories, and exclusive market offers from <span className="font-bold text-tertiary">The Modern Hearth</span>.
                  </p>
                </div>
                
                {/* Fake Submit - Routes directly to Account for demo purposes */}
                <Link href="/account" className="w-full bg-primary hover:bg-primary-container text-white font-display font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-primary/20 flex justify-center items-center gap-2 text-center">
                  Become a Member <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </Link>
              </form>

              <div className="mt-8 flex items-center gap-4">
                <div className="grow h-px bg-outline-variant/30"></div>
                <span className="text-on-surface text-xs font-body uppercase tracking-wider">Or continue with</span>
                <div className="grow h-px bg-outline-variant/30"></div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-6">
                <button className="bg-surface-low hover:bg-surface text-on-background font-bold font-body py-3 rounded-xl transition-colors flex justify-center items-center gap-2">
                  <span className="material-symbols-outlined text-[20px]">g_mobiledata</span> Google
                </button>
                <button className="bg-surface-low hover:bg-surface text-on-background font-bold font-body py-3 rounded-xl transition-colors flex justify-center items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">facebook</span> Facebook
                </button>
              </div>

              <p className="text-center mt-8 font-body text-[10px] text-on-surface/60 max-w-sm mx-auto">
                By joining, you agree to our <a href="#" className="underline">Terms of Service</a> and <a href="#" className="underline">Privacy Policy</a>. We honor your heritage and your data.
              </p>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}