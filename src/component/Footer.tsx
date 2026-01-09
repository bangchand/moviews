import Link from "next/link";
import { Github, Instagram, Linkedin, Twitter, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-12 border-t border-white/10">
      <div className="container mx-auto px-6 flex flex-col items-center text-center">
        
        {/* Title */}
        <h2 className="text-3xl font-bold mb-4">Moviews</h2>
        
        {/* Tagline */}
        <p className="text-gray-400 mb-8 max-w-md">
          Discover the latest popular movies and TV shows from around the world
        </p>
        
        {/* Social Icons */}
        <div className="flex items-center gap-6 mb-12">
          <Link href="instagram.com/chandrak_real" className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition border border-white/10 group">
             <Instagram className="w-5 h-5 text-gray-400 group-hover:text-white transition" />
          </Link>
          <Link href="https://x.com/kesatria_oren" className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition border border-white/10 group">
             <Twitter className="w-5 h-5 text-gray-400 group-hover:text-white transition" />
          </Link>
          <Link href="https://www.linkedin.com/in/chandra-kusuma-4107a8298/" className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition border border-white/10 group">
             <Linkedin className="w-5 h-5 text-gray-400 group-hover:text-white transition" />
          </Link>
          <Link href="https://github.com/bangchand" className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition border border-white/10 group">
             <Github className="w-5 h-5 text-gray-400 group-hover:text-white transition" />
          </Link>
        </div>
        
        {/* Divider */}
        <div className="w-full max-w-xs h-px bg-white/10 mb-8"></div>
        
        {/* Copyright */}
        <p className="text-sm text-gray-500 flex items-center gap-1">
          © 2025 Moviews. Made with <Heart className="w-4 h-4 fill-red-500 text-red-500 inline" /> for movie lovers
        </p>
      </div>
    </footer>
  );
}
