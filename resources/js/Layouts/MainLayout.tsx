import React, { ReactNode } from "react";
import {
    SidebarProvider,
    SidebarInset,

} from "@/Components/ui/sidebar";
import { Sidebar } from "@/shared/SideBarMenu";
import { Navbar } from "@/shared/Navbar";


interface MainLayoutProps {
    children: ReactNode
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
    return (
        <SidebarProvider>
            <div className="flex h-screen w-full">
                <Sidebar />
                <SidebarInset>
                    <Navbar />
                    <main className="flex-1 p-6 overflow-y-auto bg-gray-100">
                        {children}
                    </main>
                </SidebarInset>
            </div>
        </SidebarProvider>
    );
};

export default MainLayout;