import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function AccountPage() {
  // Fetch the authenticated user from Clerk
  const user = await currentUser();
  
  // Failsafe redirect (middleware already handles this, but good practice)
  if (!user) {
    redirect('/sign-in');
  }

  // Dynamic greeting falling back to "Chef" if no first name is set
  const firstName = user.firstName || "Chef";

  // Mock Data for Recent Orders (To be replaced with NeonDB data)
  const recentOrders = [
    {
      id: "HEARTH-82731",
      date: "Oct 14, 2023",
      total: 84.50,
      status: "OUT FOR DELIVERY",
      statusColor: "text-tertiary",
      statusDot: "bg-tertiary",
      items: [
        { name: "Aged Jollof Rice", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCHP-0SOGoAiti8RjF3ys9B3fih6af6aCK4F1TQ-MiHQPfKOcOTSpIGB-N1aYYBaj_DpGRuQkDnpnY00v-ImFL6n2gcnyk11_txLBQFiERLJl0X-U1ugZsmYuLkPaAmR2bvNsVb9N2ms1YxiyuRf999Hebne9jWNvACjhTN_g4JJtPx6Halu0QYF8W8hCnMiFxKW6Q6nat0YBygFtX6X03Hv8t8Bh7ZcTbSzi4uiyl2mlLhk4fEXRZ4bu963HQssh-Zpv23eqLQFZwI" },
        { name: "Sun-Baked Scotch Bonnet", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCeC5LFmSbhqKiolNwn84Zi24pXn2LA0WsNAMyyOLL-vNtJezdgOHybvr8NSVB81wRSs0RuIZBJBXx-McjEJQ9q4d4nfzDbaw0xVlGBOqP-RbnlcWdqhqulIdctVHBxout-9dsO90O4taT2EQRudP52x32oUzfKnP-69lyokOcYNLij2ysrzkmOdbTeXZtMuCb_ZhoAbWeyFqZKAXm_XNuwfMX0FxHsQkv7ROeVO2V5sstQi5wBGcWMjq0AyAaeFdTJk2GP9pr_FdSX" },
        { name: "Heirloom Smoked Paprika", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAi0zarItdm3xEpWvHIKZwla1jz5uUgqSJ5Tz60ehbLOA4nbG4AZY-iFe2D9q4N7qRQeLhtk37sV7DbpHmKog5tz8RS8wmdqJfRFaH9LFsynUbvudnEwmKLdgPaekO99ouegq3Eoin8VYt_l7QZ2wUGbATxphklqbe_PIm1CL0IGdRTnXUfAlRBAGReZ-P0IpANu3QcNBj47d3bezY1ga_T1p-FlmL_ZEuGzv9p2W3lbPa7PzIGKUmI_ogBu7Wjbs6_x0f-NuQlmQ8W" }
      ],
      actions: ["Track Package", "Order Details"]
    },
    {
      id: "HEARTH-71204",
      date: "Sep 28, 2023",
      total: 42.00,
      status: "DELIVERED OCT 02",
      statusColor: "text-primary",
      statusDot: "bg-primary",
      items: [
        { name: "Island Curry Masterblend", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBPP2vl8dTn9OYQTpWKdNLZFXUXgc2ztxZf0NaBAIDn0TkSbnVRmV1MON84u6los-eUAMdZcWut1zkbpEaMoY013nPoNFF_RvLX-DbVs_qiYF66LlRySu1qGtAg1j-gLx2yCWAlouU1_1KGgrna_cnC4QXGu0oVxGsUQxkyIL29AkJe7DN_BxE80fgTe0ZaHeoQJRk1Cohv6gt4kJMZpWqKzVgLjBb9_TWgeYVdfrkLLrhj3LDmwPuzbZU5aGx3RQzCBrfT0qlEqO0z" }
      ],
      actions: ["Buy it again"]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background">
      <Header />

      <main className="grow pt-32 pb-24 px-6 md:px-12 max-w-350 mx-auto w-full">
        {/* Dashboard Header */}
        <header className="mb-12">
          <h1 className="text-5xl font-display font-black tracking-tight">
            Welcome Home, <span className="text-primary">{firstName}</span>
          </h1>
          <p className="text-on-surface font-body mt-3 text-lg">
            Managing your heritage flavors and hearth rewards from Accra to the Caribbean.
          </p>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
          
          {/* Left Column: Loyalty & Settings (Span 4) */}
          <aside className="xl:col-span-4 space-y-8">
            
            {/* Hearth Rewards Card */}
            <div className="bg-surface p-8 rounded-3xl relative overflow-hidden shadow-ambient">
              {/* Decorative watermark icon */}
              <span className="material-symbols-outlined absolute -top-4 -right-4 text-[120px] text-surface-dim opacity-50 pointer-events-none" style={{ fontVariationSettings: "'FILL' 1" }}>
                local_fire_department
              </span>
              
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                  <h2 className="font-display font-bold text-2xl">Hearth Rewards</h2>
                  <span className="material-symbols-outlined text-tertiary-container" style={{ fontVariationSettings: "'FILL' 1" }}>stars</span>
                </div>
                
                <div className="flex items-end gap-2 mb-6">
                  <span className="text-5xl font-display font-black text-tertiary">2,450</span>
                  <span className="text-sm font-bold font-body text-on-surface mb-1 tracking-wider">POINTS</span>
                </div>

                <div className="w-full h-2 bg-surface-highest rounded-full overflow-hidden mb-3">
                  <div className="h-full bg-tertiary w-[80%] rounded-full"></div>
                </div>
                <p className="text-xs font-body text-on-surface mb-8">550 points until your next heritage spice bundle</p>

                <button className="w-full bg-tertiary text-white font-display font-bold py-3.5 rounded-xl hover:bg-tertiary-container transition-colors shadow-lg shadow-tertiary/20">
                  Redeem Points
                </button>
              </div>
            </div>

            {/* Payment Methods */}
            <div>
              <h3 className="font-display font-bold text-xl mb-4">Payment Methods</h3>
              <div className="space-y-3">
                <div className="bg-surface-lowest ghost-border p-4 rounded-2xl flex items-center justify-between group cursor-pointer hover:bg-surface-low transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="bg-on-background text-white text-[10px] font-black px-2 py-1 rounded">VISA</div>
                    <div>
                      <p className="font-bold font-body text-sm">•••• 4242</p>
                      <p className="text-xs text-on-surface">Expires 12/26</p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors">edit</span>
                </div>
                
                <button className="w-full ghost-border border-dashed p-4 rounded-2xl flex items-center justify-center gap-2 text-primary font-bold font-body text-sm hover:bg-surface-lowest transition-colors">
                  <span className="material-symbols-outlined text-[20px]">add_card</span>
                  Add New Method
                </button>
              </div>
            </div>

            {/* Saved Addresses */}
            <div>
              <h3 className="font-display font-bold text-xl mb-4">Saved Addresses</h3>
              <div className="bg-surface-lowest ghost-border p-6 rounded-2xl relative">
                <span className="absolute top-4 right-4 bg-primary-container/10 text-primary-container text-[10px] font-black px-2 py-1 rounded uppercase tracking-wider">Default</span>
                <p className="font-bold font-body mb-1">{user.fullName || "Kofi Mensah"}</p>
                <p className="text-sm text-on-surface font-body leading-relaxed mb-6">
                  128 Heritage Way<br />
                  Osu, Accra, Ghana
                </p>
                <button className="text-primary font-bold text-sm flex items-center gap-2 group">
                  <span className="material-symbols-outlined text-[18px]">contact_mail</span>
                  <span className="group-hover:underline underline-offset-4 decoration-2">Manage 3 Addresses</span>
                </button>
              </div>
            </div>

          </aside>

          {/* Right Column: Order History & Referrals (Span 8) */}
          <section className="xl:col-span-8 flex flex-col gap-10">
            
            {/* Recent Orders Header */}
            <div className="flex items-end justify-between border-b ghost-border-b pb-4">
              <h2 className="font-display font-black text-3xl">Recent Orders</h2>
              <button className="text-sm font-bold font-body flex items-center gap-1 group hover:text-primary transition-colors">
                View History <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">arrow_right_alt</span>
              </button>
            </div>

            {/* Order Cards List */}
            <div className="space-y-6">
              {recentOrders.map((order, index) => (
                <div key={index} className="bg-surface-lowest ghost-border rounded-3xl p-6 sm:p-8 hover:shadow-ambient transition-shadow">
                  {/* Order Meta Data */}
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
                    <div className="flex gap-8 sm:gap-16">
                      <div>
                        <p className="text-xs font-bold text-on-surface tracking-wider uppercase mb-1">Order Placed</p>
                        <p className="font-body font-bold">{order.date}</p>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-on-surface tracking-wider uppercase mb-1">Total</p>
                        <p className="font-body font-bold">${order.total.toFixed(2)}</p>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-on-surface tracking-wider uppercase mb-1">Order #</p>
                        <p className="font-body font-bold">{order.id}</p>
                      </div>
                    </div>
                    <div className={`flex items-center gap-2 text-xs font-bold uppercase tracking-wider ${order.statusColor}`}>
                      {order.status === "DELIVERED OCT 02" ? (
                         <span className="material-symbols-outlined text-[18px]">check_circle</span>
                      ) : (
                         <span className={`w-2 h-2 rounded-full ${order.statusDot}`}></span>
                      )}
                      {order.status}
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="shrink-0 text-center w-24">
                        <div className="w-24 h-24 rounded-2xl overflow-hidden bg-surface mb-3 relative ghost-border">
                          <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <p className="text-[10px] font-body leading-tight px-1 text-on-surface">{item.name}</p>
                      </div>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 flex-wrap">
                    {order.actions.map((action, actionIdx) => (
                      <button 
                        key={actionIdx}
                        className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all font-display ${
                          action === 'Buy it again' 
                            ? 'bg-secondary text-secondary-foreground hover:brightness-105'
                            : action === 'Track Package'
                            ? 'bg-primary text-white hover:bg-primary-container'
                            : 'ghost-border hover:bg-surface-low text-on-background'
                        }`}
                      >
                        {action}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Referral Block */}
            <div className="bg-surface mt-4 rounded-3xl overflow-hidden flex flex-col sm:flex-row relative shadow-ambient">
               <div className="p-8 sm:p-12 sm:w-2/3 flex flex-col justify-center">
                  <h3 className="font-display font-black text-2xl mb-3">The Hearth Referral</h3>
                  <p className="font-body text-sm text-on-surface leading-relaxed mb-8 max-w-md">
                    Invite a fellow chef to the Hearth. When they place their first order over $50, you both receive 500 points towards your next heritage basket.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input 
                      type="text" 
                      readOnly 
                      value={`HEARTH-${firstName.toUpperCase()}-77`} 
                      className="bg-surface-lowest px-4 py-3 rounded-xl ghost-border font-body font-bold text-sm focus:outline-none w-full sm:max-w-50"
                    />
                    <button className="bg-primary text-white px-6 py-3 rounded-xl font-display font-bold hover:bg-primary-container transition-colors whitespace-nowrap">
                      Copy Link
                    </button>
                  </div>
               </div>
               
               {/* Decorative Graphic Side */}
               <div className="sm:w-1/3 bg-tertiary-container relative hidden sm:flex items-center justify-center min-h-62.5">
                  {/* Subtle pattern overlay */}
                  <div className="absolute inset-0 opacity-[0.05] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none"></div>
                  <div className="w-24 h-24 bg-tertiary rounded-4xl rotate-12 flex items-center justify-center shadow-2xl">
                     <span className="material-symbols-outlined text-white text-[48px] -rotate-12">handshake</span>
                  </div>
               </div>
            </div>

          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}