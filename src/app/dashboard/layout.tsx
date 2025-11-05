
'use client';
import type { ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
} from '@/components/ui/sidebar';
import {
  Home,
  Truck,
  Settings,
  LogOut,
  Bell,
  Package,
  Receipt,
  ClipboardList,
  ShoppingCart,
} from 'lucide-react';
import AuthGuard from '@/components/auth-guard';
import { Logo } from '@/components/logo';
import { UserNav } from '@/components/dashboard/user-nav';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import { AppDataProvider } from '@/contexts/app-data-provider';

function DashboardSidebar() {
  const { logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const isActive = (path: string) => pathname.startsWith(path) && (pathname === path || path !== '/dashboard');

  return (
    <Sidebar>
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton href="/dashboard" tooltip="Dashboard" isActive={pathname === '/dashboard'}>
              <Home />
              <span>Dashboard</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton href="/dashboard/shipments" tooltip="Shipments" isActive={isActive('/dashboard/shipments')}>
              <Truck />
              <span>Shipments</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton href="/dashboard/inventory" tooltip="Inventory" isActive={isActive('/dashboard/inventory')}>
              <Package />
              <span>Inventory</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton href="/dashboard/bills" tooltip="Bills" isActive={isActive('/dashboard/bills')}>
              <Receipt />
              <span>Bills</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton href="/dashboard/needed-drugs" tooltip="Needed Drugs" isActive={isActive('/dashboard/needed-drugs')}>
              <ClipboardList />
              <span>Needed Drugs</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
           <SidebarMenuItem>
            <SidebarMenuButton href="/dashboard/orders" tooltip="Orders" isActive={isActive('/dashboard/orders')}>
              <ShoppingCart />
              <span>Orders</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
         <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton href="/dashboard/settings" tooltip="Settings" isActive={isActive('/dashboard/settings')}>
                <Settings />
                <span>Settings</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton onClick={handleLogout} tooltip="Logout">
                <LogOut />
                <span>Logout</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}

function DashboardHeader() {
    return (
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
            <div className="ml-auto flex items-center gap-4">
                <Button variant="outline" size="icon">
                    <Bell className="h-4 w-4" />
                    <span className="sr-only">Toggle notifications</span>
                </Button>
                <UserNav />
            </div>
        </header>
    )
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <AuthGuard>
      <AppDataProvider>
        <SidebarProvider>
          <div className="flex min-h-screen w-full">
              <DashboardSidebar />
              <SidebarInset className="flex flex-col">
                  <DashboardHeader />
                  <main className="flex-1 overflow-auto p-4 sm:px-6 sm:py-0">
                      {children}
                  </main>
              </SidebarInset>
          </div>
        </SidebarProvider>
      </AppDataProvider>
    </AuthGuard>
  );
}
