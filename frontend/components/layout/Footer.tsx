import Link from "next/link";
import { Sprout } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div>
          <div className="flex items-center gap-2 text-primary font-bold text-lg mb-2">
            <Sprout className="w-5 h-5" />
            AgriScheme
          </div>
          <p className="text-sm text-outline max-w-xs">
            Empowering Indian farmers with smart access to government schemes and agricultural support.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
          <div className="flex flex-col gap-2">
            <span className="font-semibold text-primary">Platform</span>
            <Link href="/schemes" className="text-outline hover:text-primary transition-colors">Schemes</Link>
            <Link href="/dashboard" className="text-outline hover:text-primary transition-colors">Dashboard</Link>
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-semibold text-primary">Account</span>
            <Link href="/login" className="text-outline hover:text-primary transition-colors">Login</Link>
            <Link href="/signup" className="text-outline hover:text-primary transition-colors">Sign Up</Link>
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-semibold text-primary">Legal</span>
            <a href="#" className="text-outline hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="text-outline hover:text-primary transition-colors">Terms of Use</a>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-100">
        <p className="text-center text-xs text-outline py-4">
          © {new Date().getFullYear()} AgriScheme. Empowering Rural Growth.
        </p>
      </div>
    </footer>
  );
}
