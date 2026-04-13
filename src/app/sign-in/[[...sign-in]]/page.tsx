import { SignIn } from "@clerk/nextjs";
import Link from "next/link";

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Minimal Header */}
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

          {/* Right Side - Clerk Auth */}
          <div className="w-full md:w-1/2 flex items-center justify-center p-8 lg:p-16 bg-surface-lowest relative">
            {/* The Adinkra watermark background from your design */}
            <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none"></div>
            
            <div className="w-full max-w-md relative z-10">
              <SignIn 
                appearance={{
                  elements: {
                    rootBox: "w-full",
                    card: "bg-transparent shadow-none p-0",
                    headerTitle: "font-display text-4xl font-black text-[#28180d]",
                    headerSubtitle: "font-body text-[#28180d]/70 text-base mt-2",
                    formButtonPrimary: "bg-[#39614e] hover:bg-[#517966] text-white font-display font-bold py-3 rounded-xl transition-all shadow-lg shadow-[#39614e]/20",
                    formFieldLabel: "font-body font-bold text-[#28180d] mb-1",
                    formFieldInput: "bg-[#fff1ea] border-none rounded-xl px-4 py-3 text-[#28180d] focus:ring-2 focus:ring-[#39614e] font-body",
                    footerActionLink: "text-[#be4f00] font-bold hover:text-[#973d00]",
                    dividerLine: "bg-[#dfc0b7]/30",
                    dividerText: "text-[#28180d]/60 font-body text-xs",
                    socialButtonsBlockButton: "border-[#dfc0b7]/50 hover:bg-[#ffeade] text-[#28180d] font-bold font-body py-3 rounded-xl transition-colors",
                    socialButtonsBlockButtonText: "font-bold",
                    formFieldAction: "text-[#973d00] hover:text-[#be4f00] font-bold font-body"
                  }
                }}
              />
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}