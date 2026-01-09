"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { createRequestToken, createSession, deleteSession } from "@/api/auth";
import { getAccountDetails,  } from "@/api/account";
import { getGenres } from "@/api/movie";
import Link from "next/link";
import { User, LogOut, Menu, X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { AccountDetails } from "@/types/account";

export default function Navbar() {
  const [user, setUser] = useState<AccountDetails | null>(null);
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleLogin = async () => {
    try {
      const res = await createRequestToken();
      if (res.success) {
        const redirectUrl = window.location.href;
        window.location.href = `https://www.themoviedb.org/authenticate/${res.request_token}?redirect_to=${redirectUrl}`;
      }
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const handleLogout = useCallback(async () => {
    const sessionId = localStorage.getItem("tmdb_session_id");
    if (sessionId) {
      await deleteSession(sessionId);
      localStorage.removeItem("tmdb_session_id");
      setUser(null);
      router.refresh();
    }
  }, [router]);

  useEffect(() => {
    const initSession = async () => {
      const sessionId = localStorage.getItem("tmdb_session_id");
      const requestToken = searchParams.get("request_token");
      const approved = searchParams.get("approved");

      if (sessionId) {
        // Fetch user details if session exists
        try {
          const userData = await getAccountDetails(sessionId);
          setUser(userData);
        } catch (error) {
          console.error("Session invalid:", error);
          handleLogout();
        }
      } else if (requestToken && approved === "true") {
        // Create session from approved token
        try {
          const res = await createSession(requestToken);
          if (res.success) {
            localStorage.setItem("tmdb_session_id", res.session_id);
            const userData = await getAccountDetails(res.session_id);
            setUser(userData);
            // Clean URL
            router.replace("/");
          }
        } catch (error) {
          console.error("Failed to create session:", error);
        }
      }
    };

    initSession();
  }, [searchParams, router, handleLogout]);

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [genres, setGenres] = useState<{ id: number; name: string }[]>([]);

  useEffect(() => {
    getGenres().then((data) => setGenres(data.genres)).catch(err => console.error("Failed to fetch genres", err));
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      const normalizedQuery = searchQuery.trim().toLowerCase();
      const matchedGenre = genres.find(g => g.name.toLowerCase() === normalizedQuery);

      if (matchedGenre) {
        router.push(`/search?genre=${matchedGenre.id}&genreName=${encodeURIComponent(matchedGenre.name)}`);
      } else {
        router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
      }
      setIsSearchOpen(false);
      setIsMobileMenuOpen(false);
    }
  };

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-black/50 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-4 md:px-6 py-4 flex justify-between items-center">
        {/* LOGO & MENU */}
        <div className="flex items-center gap-4 md:gap-8">
          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white"
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>

          <Link href="/" className="text-2xl md:text-3xl font-bold text-primary tracking-tighter">
            MOVIEWS
          </Link>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-300">
            <Link href="/" className="hover:text-primary transition">Home</Link>
            {user && (
              <Link href="/watchlist" className="hover:text-primary transition">Watchlist</Link>
            )}
          </div>
        </div>

        {/* ACTIONS */}
        <div className="flex items-center gap-2 md:gap-6">
          {/* Search Bar */}
          <div className="relative flex items-center">
             <form 
               onSubmit={handleSearchSubmit}
               className={`
                 flex items-center 
                 transition-all duration-300 ease-in-out
                 ${isSearchOpen ? "w-32 sm:w-48 md:w-64 opacity-100" : "w-0 opacity-0 overflow-hidden"}
               `}
             >
               <input
                 ref={searchInputRef}
                 type="text"
                 placeholder="Search..."
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
                 className="w-full bg-white/10 text-white px-3 py-1.5 md:px-4 md:py-2 rounded-l-full outline-none focus:bg-white/20 transition text-sm"
                 onBlur={() => !searchQuery && setIsSearchOpen(false)}
               />
             </form>

            <button 
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className={`
                text-gray-300 hover:text-primary transition active:scale-95 transform
                ${isSearchOpen ? "bg-primary text-white p-1.5 md:p-2 rounded-r-full" : ""}
              `}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>

          {user ? (
            <div className="flex items-center gap-2 md:gap-4">
              <div className="flex items-center gap-2 text-white">
                <User className="w-5 h-5 text-primary" />
                <span className="hidden md:block">{user.username}</span>
              </div>
              <button
                onClick={handleLogout}
                className="bg-white/10 p-2 rounded-full hover:bg-white/20 transition text-white active:scale-95 transform"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={handleLogin}
              className="bg-primary text-white px-4 py-1.5 md:px-6 md:py-2 rounded-full hover:bg-teal-600 transition font-medium shadow-lg shadow-primary/25 active:scale-95 transform text-sm md:text-base"
            >
              Login
            </button>
          )}
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-xl border-t border-white/10 p-4 flex flex-col gap-4">
          <Link 
            href="/" 
            className="text-lg font-medium text-gray-300 hover:text-primary transition py-2 border-b border-white/5"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Home
          </Link>
          {user && (
            <Link 
              href="/watchlist" 
              className="text-lg font-medium text-gray-300 hover:text-primary transition py-2 border-b border-white/5"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Watchlist
            </Link>
          )}
           {!user && (
            <button 
              onClick={handleLogin}
              className="text-lg font-medium text-primary hover:text-white transition py-2 text-left"
            >
              Login
            </button>
          )}
        </div>
      )}
    </nav>
  );
}
