import ApplicationLogo from '@/Components/ApplicationLogo';
import { Head, Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';

type User = {
    id: number;
    name: string;
    email: string;
};

type WelcomeProps = {
    auth: {
        user: User | null;
    };
    laravelVersion: string;
    phpVersion: string;
};

const getRoute = (name: string) => {
    switch (name) {
        case 'dashboard':
            return '/dashboard';
        case 'login':
            return '/login';
        case 'register':
            return '/register';
        default:
            return '/';
    }
};

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 59.99,
        image:
            "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80",
        description: "High-quality sound without the wires.",
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 109.95,
        image:
            "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=400&q=80",
        description: "Track fitness and stay connected.",
    },
    {
        id: 3,
        name: "Gaming Mouse",
        price: 32.5,
        image:
            "https://images.unsplash.com/photo-1563298723-dcfebaa392e3?auto=format&fit=crop&w=400&q=80",
        description: "Ultra-responsive for a competitive edge.",
    },
];

export default function Welcome({
    auth,
    laravelVersion,
    phpVersion,
}: WelcomeProps) {

    const [blurHeader, setBlurHeader] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setBlurHeader(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    function MobileMenu({ auth }: { auth: any }) {

        return (
            <div>
                <button
                    aria-label="Open navigation menu"
                    className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none"
                    onClick={() => setOpen(!open)}
                >
                    <svg
                        className="h-6 w-6"
                        stroke="currentColor"
                        fill="none"
                        viewBox="0 0 24 24"
                    >
                        {open ? (
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M6 18L18 6M6 6l12 12"
                            />
                        ) : (
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M4 6h16M4 12h16M4 18h16"
                            />
                        )}
                    </svg>
                </button>
                {/* Dropdown menu */}
                {open && (
                    <div className="absolute right-4 top-16 mt-2 min-w-[140px] rounded-lg bg-white shadow-xl border flex flex-col z-50 animate-fade-in-up">
                        {auth.user ? (
                            <Link
                                href={getRoute('dashboard')}
                                className="block px-6 py-3 text-sm font-medium text-[#6366F1] hover:bg-indigo-50"
                                onClick={() => setOpen(false)}
                            >
                                Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href={getRoute('login')}
                                    className="block px-6 py-3 text-sm text-gray-800 hover:bg-gray-50"
                                    onClick={() => setOpen(false)}
                                >
                                    Log in
                                </Link>
                                <Link
                                    href={getRoute('register')}
                                    className="block px-6 py-3 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-b-lg transition"
                                    onClick={() => setOpen(false)}
                                >
                                    Get Started
                                </Link>
                            </>
                        )}
                    </div>
                )}
            </div>
        );
    }

    return (
        <>
            <Head title="AHM E-Commerce" />
            <div className="min-h-screen flex flex-col text-gray-900">
                {/* --- Navigation Bar --- */}
                <header
                    className={
                        "w-full flex justify-center py-4 px-4 border-b sticky top-0 z-10 transition-colors duration-300" +
                        (blurHeader
                            ? " bg-white/90 backdrop-blur-lg"
                            : " bg-transparent")
                    }
                >
                    <div className="w-full max-w-6xl flex items-center justify-between">
                        {/* Left: Logo & Brand */}
                        <div className="flex items-center gap-2">
                            <ApplicationLogo />
                            <span className="text-lg font-semibold tracking-wide whitespace-nowrap">AHM E-Commerce</span>
                        </div>
                        {/* Desktop nav */}
                        <nav className="hidden sm:block">
                            {auth.user ? (
                                <Link
                                    href={getRoute('dashboard')}
                                    className="text-sm font-medium px-5 py-2 rounded-xl bg-[#6366F1] text-white hover:bg-indigo-700 transition"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <div className="flex gap-2">
                                    <Link
                                        href={getRoute('login')}
                                        className="text-sm font-medium px-5 py-2 text-gray-700 hover:bg-gray-100 transition"
                                    >
                                        Log in
                                    </Link>
                                    <Link
                                        href={getRoute('register')}
                                        className="text-sm font-medium px-5 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 transition"
                                    >
                                        Get Started
                                    </Link>
                                </div>
                            )}
                        </nav>
                        {/* Mobile Nav Menu */}
                        <div className="sm:hidden">
                            <MobileMenu auth={auth} />
                        </div>
                    </div>
                </header>

                {/* --- Hero Section --- */}
                <section className="w-full relative flex justify-center items-center min-h-screen border-b">
                    <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]"><div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_800px_at_100%_200px,#d5c5ff,transparent)]"></div></div>
                    <div className="max-w-5xl mx-auto px-4 py-16 flex flex-col items-center text-center">
                        <span className="inline-flex items-center gap-2 mb-6 px-5 py-2 rounded-full shadow-sm bg-gradient-to-r from-indigo-600 to-violet-500 text-white text-sm font-semibold tracking-wider uppercase ring-1 ring-indigo-300/60 backdrop-blur-lg animate-fade-in">
                            <svg className="w-4 h-4 animate-bounce" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 20 20"><path strokeLinecap="round" strokeLinejoin="round" d="M3 7h4l2 6 4-12 3 6h4" /></svg>
                            Shop Here
                        </span>
                        <h1 className="text-4xl md:text-7xl font-bold mb-4 tracking-tight text-gray-900 leading-tight">
                            Discover tomorrow's tech, <span className="text-indigo-600">today.</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-500 mb-8 max-w-2xl">
                            Handpicked modern electronics for everyday life. Simple, elegant, and honest prices.
                        </p>
                        {/* {!auth.user && ( */}
                        <div className="flex flex-col md:flex-row gap-6 items-center justify-center mt-8 animate-fade-in">
                            {/* Modern Stat Card: Total Sales */}
                            <div className="px-8 py-6 flex flex-col items-center min-w-[180px]">
                                <span className="text-xs text-gray-500 uppercase mb-2 tracking-wider">Total Sales</span>
                                <span className="text-3xl font-bold text-indigo-600 mb-1">$18,320</span>
                                <span className="text-green-500 text-xs font-semibold bg-green-100 px-2 py-0.5 rounded-full">
                                    +7.2% <span className="ml-1">this month</span>
                                </span>
                            </div>
                            {/* Modern Stat Card: Clients */}
                            <div className="px-8 py-6 flex flex-col items-center min-w-[180px]">
                                <span className="text-xs text-gray-500 uppercase mb-2 tracking-wider">Clients</span>
                                <span className="text-3xl font-bold text-indigo-600 mb-1">1,274</span>
                                <span className="text-blue-500 text-xs font-semibold bg-blue-100 px-2 py-0.5 rounded-full">
                                    +3.8% <span className="ml-1">new</span>
                                </span>
                            </div>
                            {/* Modern Stat Card: Store Rating */}
                            <div className="px-8 py-6 flex flex-col items-center min-w-[180px]">
                                <span className="text-xs text-gray-500 uppercase mb-2 tracking-wider">Store Rating</span>
                                <div className="flex items-center gap-1 mb-1">
                                    {/* Star Icons */}
                                    {[1, 2, 3, 4, 5].map(i => (
                                        <svg key={i} className={`h-5 w-5 ${i <= 4 ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M10 15l-5.878 3.09 1.122-6.54L.488 6.91l6.561-.955L10 0l2.951 5.955 6.561.955-4.758 4.64 1.122 6.54z" />
                                        </svg>
                                    ))}
                                    <span className="ml-2 text-lg font-semibold text-gray-700">4.0</span>
                                </div>
                                <span className="text-xs text-gray-400">Based on 980 reviews</span>
                            </div>
                        </div>
                        {/* )} */}
                    </div>
                </section>

                {/* --- Product Section --- */}
                <section className="w-full flex justify-center bg-[#fbfbfc] min-h-screen">
                    <div className="max-w-6xl mx-auto w-full px-4 py-14 flex flex-col">
                        <div className="mb-8 text-center">
                            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-1">
                                Featured Products
                            </h2>
                            <p className="text-base text-gray-500">
                                Explore our curated selection of top tech items
                            </p>
                        </div>
                        <div className="w-full grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
                            {products.map((product) => (
                                <div
                                    key={product.id}
                                    className="bg-white border border-gray-200 rounded-2xl flex flex-col items-center p-6 shadow-sm hover:shadow-lg transition group"
                                >
                                    <div className="w-28 h-28 flex items-center justify-center rounded-xl bg-gray-50 mb-5 overflow-hidden">
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="w-24 h-24 object-cover rounded-lg transition-transform duration-300 group-hover:scale-105"
                                        />
                                    </div>
                                    <h3 className="text-lg font-semibold text-gray-800 mb-1 text-center">
                                        {product.name}
                                    </h3>
                                    <p className="text-sm text-gray-500 mb-4 text-center min-h-[40px]">
                                        {product.description}
                                    </p>
                                    <div className="font-bold text-indigo-600 text-lg mb-5">${product.price.toFixed(2)}</div>
                                    <button
                                        className="w-full py-2 rounded-full bg-gradient-to-r from-indigo-600 to-violet-500 text-white text-sm font-medium hover:from-indigo-700 hover:to-violet-600 focus:outline-none shadow-md transition"
                                    >
                                        Add to Cart
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* --- Footer --- */}
                <footer className="py-6 mt-auto bg-white border-t">
                    <div className="max-w-6xl mx-auto px-4 flex flex-col gap-2 items-center justify-between sm:flex-row text-xs text-gray-400">
                        <div>
                            &copy; {new Date().getFullYear()} AHM E-Commerce.
                        </div>
                        <div className="flex items-center gap-4">
                            <span>
                                Laravel <span className="font-medium text-indigo-700">v{laravelVersion}</span>
                            </span>
                            <span>
                                PHP <span className="font-medium text-indigo-700">v{phpVersion}</span>
                            </span>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}
