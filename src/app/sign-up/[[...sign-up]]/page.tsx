import { SignUp } from "@clerk/nextjs";
import Link from "next/link";

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col relative overflow-hidden">
      {/* Background Watermark */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none z-0"></div>

      <main className="grow flex items-center justify-center p-6 relative z-10">
        <div className="w-full max-w-6xl bg-surface-lowest rounded-4xl shadow-ambient overflow-hidden flex flex-col md:flex-row min-h-187.5">
          
          {/* Left Side - Green Brand Block */}
          <div className="w-full md:w-1/2 bg-primary p-12 lg:p-16 flex flex-col justify-between  md:flex relative overflow-hidden">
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
              
              {/* Feature Icons */}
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

          {/* Right Side - Clerk Auth */}
          <div className="w-full md:w-1/2 flex items-center justify-center p-8 lg:p-16 bg-surface-lowest">
            <div className="w-full max-w-md">
              <SignUp 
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
                    socialButtonsBlockButtonText: "font-bold"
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