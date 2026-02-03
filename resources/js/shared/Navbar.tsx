import { Download, LogOut, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

import { SidebarTrigger } from "@/Components/ui/sidebar";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/Components/ui/dropdown-menu";

import { usePage } from "@inertiajs/react";

declare function route(name: string): string & { current: (name: string) => boolean };
declare function route(): { current: (name: string) => boolean };

interface User {
    name: string;
    email: string;
}

interface PageProps {
    auth: {
        user: User;
    };
    [key: string]: any;
}

export function Navbar() {
    const location = usePage().url;
    const { auth } = usePage<PageProps>().props;
    const user = auth.user;

    // const handleLogout = async () => {
    //     await auth.logout();
    //     navigate(route('login'));
    // };

    return (
        <header className="h-16 border-b border-border bg-background px-6">
            <div className="flex h-full items-center justify-between">
                {/* Left side */}
                <div className="flex items-center space-x-4">
                    <SidebarTrigger />

                    {/* Search box */}
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search..."
                            className="pl-3 pr-10 py-1.5 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-400 text-sm bg-white"
                        />
                        <Search className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4 pointer-events-none" />
                    </div>
                </div>

                {/* Right side */}
                <div className="flex items-center space-x-4">
                    <div className="flex items-center gap-2">
                        <Button variant={"outline"}><Download /> Export</Button>
                        <Button variant={"outline"} className="bg-[#cedf38] text-black"><Plus className="text-black" /> New Product</Button>
                    </div>

                    {/* <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                                <LogOut className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem
                                onClick={() => {
                                    route('logout');
                                }}

                            >
                                Log out
                            </DropdownMenuItem>

                        </DropdownMenuContent>
                    </DropdownMenu> */}
                </div>
            </div>
        </header>
    );
}