"use client";
import { useEffect, useState, useRef } from "react";
import { Briefcase, Bell, LogOut, Home, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { aboutUser } from "@/app/redux/slices/authSlice";

export default function HeaderNavbar() {
  const reduxUser = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const [user, setUser] = useState(null);
  const [notifications, setNotifications] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const router = useRouter();

  const navBar = [
    { name: "Home", link: "/" },
    { name: "Home Services", link: "/home-services" },
    { name: "How it works", link: "/how-it-works" },
    { name: "Find a Room", link: "/messages" },
  ];

  // Sync Redux user state
  useEffect(() => {
    if (reduxUser?.user) {
      setUser(reduxUser.user);
    } else {
      setUser(null);
    }
  }, [reduxUser]);

  // Fetch user on mount if Redux empty
  useEffect(() => {
    if (reduxUser?.user) return;
    (async () => {
      try {
        const res = await fetch("http://localhost:5000/api/users/profile", {
          credentials: "include",
        });
        const data = await res.json();
        if (data.data?.user) {
          setUser(data.data.user);
          dispatch(aboutUser());
        }
      } catch (err) {
        setUser(null);
      }
    })();
  }, [reduxUser, dispatch]);

  const handleProvider = async () => {
    if (!user) return router.push("/auth/login");
    try {
      const res = await fetch("http://localhost:5000/api/users/profile", {
        credentials: "include",
      });
      const data = await res.json();
      const freshUser = data.data;
      if (!freshUser?.service_provider_id) {
        router.push("/service-provider/kyc?name=service_provider");
      } else {
        router.push("/dashboard/provider-dashboard");
      }
      dispatch(aboutUser());
    } catch {
      router.push("/auth/login");
    }
  };

  const handleGharbeti = async () => {
    if (!user) return router.push("/auth/login");
    try {
      const res = await fetch("http://localhost:5000/api/users/profile", {
        credentials: "include",
      });
      const data = await res.json();
      const freshUser = data.data;
      if (!freshUser?.gharbeti_id) {
        router.push("/service-provider/kyc?name=gharbeti");
      } else {
        router.push("/dashboard/gharbeti-dashboard");
      }
      dispatch(aboutUser());
    } catch {
      router.push("/auth/login");
    }
  };

  const handleLogout = async () => {
    await fetch("http://localhost:5000/api/users/logout", {
      credentials: "include",
      method: "POST",
    });
    setUser(null);
    router.push("/");
  };

  return (
    <header className="w-full z-23 border-b bg-white/90 backdrop-blur-lg shadow-sm px-8">
      <div className="px-12 sm:px-6 lg:px-12">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 shadow">
                <Briefcase className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent tracking-tight">
                Kaam Chaa
              </span>
            </Link>
          </div>

          {/* Desktop Navbar */}
          <nav className="hidden md:flex items-center space-x-6">
            {navBar.map((item) => (
              <Link
                key={item.name}
                href={item.link}
                className="text-gray-700 font-medium hover:text-green-700 transition-colors px-2 py-1 rounded-lg hover:bg-green-50"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center space-x-2">
            {!user ? (
              <>
                <Link href="/auth/login">
                  <Button variant="ghost" className="text-gray-700 hover:text-green-700 font-semibold">
                    Sign In
                  </Button>
                </Link>
                <Link href="/auth/register">
                  <Button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold shadow">
                    Register
                  </Button>
                </Link>
              </>
            ) : (
              <>
                {/* Notifications */}
                <div className="relative">
                  <Button variant="ghost" className="p-2" onClick={() => setShowDropdown(!showDropdown)}>
                    <Bell className="h-6 w-6 text-gray-700" />
                    {notifications.length > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full animate-pulse">
                        {notifications.length}
                      </span>
                    )}
                  </Button>
                  {showDropdown && (
                    <div className="absolute right-0 mt-2 w-80 bg-white shadow-xl rounded-xl border border-gray-200 z-50 animate-fade-in">
                      <div className="p-3 font-semibold text-green-700 border-b">Notifications</div>
                      <div className="max-h-64 overflow-y-auto">
                        {notifications.length === 0 ? (
                          <div className="p-4 text-sm text-gray-500">No notifications</div>
                        ) : (
                          notifications.map((n, idx) => (
                            <div key={idx} className="p-3 border-b text-sm hover:bg-green-50 transition">
                              {n.message}
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Service Provider / Gharbeti */}
                <Button
                  variant="outline"
                  className="hidden md:flex items-center gap-2 rounded-2xl border-green-200 text-green-700 hover:bg-green-50 hover:text-green-900 shadow-sm font-semibold"
                  onClick={handleProvider}
                >
                  <Briefcase className="h-5 w-5" /> Become a Service Provider
                </Button>
                <Button
                  variant="outline"
                  className="hidden md:flex items-center gap-2 rounded-2xl border-green-200 text-green-700 hover:bg-green-50 hover:text-green-900 shadow-sm font-semibold"
                  onClick={handleGharbeti}
                >
                  <Home className="h-5 w-5" /> Become a Gharbeti
                </Button>

                {/* My Bookings */}
                <Button
                  variant="ghost"
                  className="hidden md:flex items-center text-gray-600 hover:text-green-700 font-semibold"
                  onClick={() => router.push("/user/bookings")}
                >
                  <Briefcase className="h-4 w-4 mr-1" /> My Bookings
                </Button>

                {/* Logout */}
                <Button variant="ghost" onClick={handleLogout} className="flex items-center text-gray-600 hover:text-red-600 font-semibold">
                  <LogOut className="h-4 w-4 mr-1" /> Logout
                </Button>
              </>
            )}

            {/* Mobile hamburger */}
            <Button variant="ghost" className="md:hidden p-2" onClick={() => setMobileMenu((v) => !v)} aria-label="Open Menu">
              {mobileMenu ? <X className="h-7 w-7 text-green-700" /> : <Menu className="h-7 w-7 text-green-700" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenu && (
        <div className="md:hidden bg-white border-t shadow-lg animate-fade-in">
          <nav className="flex flex-col px-6 py-4 space-y-2">
            {navBar.map((item) => (
              <Link key={item.name} href={item.link} className="text-gray-700 font-medium hover:text-green-700 transition-colors px-2 py-2 rounded-lg hover:bg-green-50" onClick={() => setMobileMenu(false)}>
                {item.name}
              </Link>
            ))}
            {!user ? (
              <>
                <Link href="/auth/login" onClick={() => setMobileMenu(false)}>
                  <Button variant="ghost" className="w-full text-gray-700 hover:text-green-700 font-semibold justify-start">Sign In</Button>
                </Link>
                <Link href="/auth/register" onClick={() => setMobileMenu(false)}>
                  <Button className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold shadow">Register</Button>
                </Link>
              </>
            ) : (
              <>
                <Button variant="outline" className="w-full flex items-center gap-2 rounded-2xl border-green-200 text-green-700 hover:bg-green-50 hover:text-green-900 shadow-sm font-semibold" onClick={() => { setMobileMenu(false); handleProvider(); }}>
                  <Briefcase className="h-5 w-5" /> Become a Service Provider
                </Button>
                <Button variant="outline" className="w-full flex items-center gap-2 rounded-2xl border-green-200 text-green-700 hover:bg-green-50 hover:text-green-900 shadow-sm font-semibold" onClick={() => { setMobileMenu(false); handleGharbeti(); }}>
                  <Home className="h-5 w-5" /> Become a Gharbeti
                </Button>
                <Button variant="ghost" className="w-full flex items-center text-gray-600 hover:text-green-700 font-semibold justify-start" onClick={() => { setMobileMenu(false); router.push("/user/bookings"); }}>
                  <Briefcase className="h-4 w-4 mr-1" /> My Bookings
                </Button>
                <Button variant="ghost" className="w-full flex items-center text-gray-600 hover:text-red-600 font-semibold justify-start" onClick={() => { setMobileMenu(false); handleLogout(); }}>
                  <LogOut className="h-4 w-4 mr-1" /> Logout
                </Button>
              </>
            )}
          </nav>
        </div>
      )}

      <style jsx global>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fade-in 0.2s ease; }
      `}</style>
    </header>
  );
}
