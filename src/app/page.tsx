import {
  Footer,
  Hero,
  HowItWorks,
  Navbar,
  Showcases,
  Workspaces,
} from "@/features/landing";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#f7faf9] text-[#0f293a]">
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <HowItWorks />
        <Showcases />
        <Workspaces />
      </main>
      <Footer />
    </div>
  );
}
