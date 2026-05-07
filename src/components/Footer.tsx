import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-zinc-900 border-t border-zinc-800 pt-12 pb-8">
      <div className="flex flex-col md:flex-row justify-between items-center w-full px-6 max-w-container mx-auto gap-6">
        <div>
          <div className="text-lg font-bold text-white mb-1">Hotel 2000</div>
          <p className="text-xs text-zinc-400 max-w-sm">
            © {new Date().getFullYear()} Hotel 2000 Monsano. Comfort e praticità nel cuore delle Marche.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-6">
          <Link href="#" className="text-xs text-zinc-400 hover:text-yellow-500 transition-colors">
            Privacy Policy
          </Link>
          <Link href="#" className="text-xs text-zinc-400 hover:text-yellow-500 transition-colors">
            Cookie Policy
          </Link>
          <Link href="/contatti" className="text-xs text-zinc-400 hover:text-yellow-500 transition-colors">
            Contatti
          </Link>
          <Link href="/contatti" className="text-xs text-zinc-400 hover:text-yellow-500 transition-colors">
            Dove Siamo
          </Link>
        </div>
      </div>
    </footer>
  );
}
