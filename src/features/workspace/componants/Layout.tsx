import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "./app-sidebar";
import { Header } from "./Header";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="w-[100%]">
         <div>
            <Header />
         </div>
        <SidebarTrigger />
        <div>
          <div>
               {children}
          </div>
        </div>
      </main>
    </SidebarProvider>
  );
}
