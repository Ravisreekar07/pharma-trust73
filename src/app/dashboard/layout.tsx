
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
  Package,
  Receipt,
  ClipboardList,
  ShoppingCart,
  User,
  MessageSquare,
  BarChart,
  Blocks,
} from 'lucide-react';
import AuthGuard from '@/components/auth-guard';
import { Logo } from '@/components/logo';
import { UserNav } from '@/components/dashboard/user-nav';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/use-auth';
import { AppDataProvider } from '@/contexts/app-data-provider';
import Link from 'next/link';
import { FeedbackDialog } from '@/components/dashboard/feedback-dialog';
import { AlertsProvider } from '@/contexts/alerts-provider';
import { AlertsMenu } from '@/components/dashboard/alerts-menu';

function DashboardSidebar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const isActive = (path: string) => {
    if (path === '/dashboard') {
        return pathname === '/dashboard';
    }
    return pathname.startsWith(path);
  };

  const fdaNav = [
    { href: "/dashboard/shipments", icon: Truck, label: "Shipments" },
    { href: "/dashboard/bills", icon: Receipt, label: "Bills" },
    { href: "/dashboard/analytics", icon: BarChart, label: "Analytics" },
    { href: "/dashboard/blockchain", icon: Blocks, label: "Blockchain" },
  ];
  const manufacturerNav = [
    { href: "/dashboard/inventory", icon: Package, label: "Inventory" },
    { href: "/dashboard/shipments", icon: Truck, label: "Shipments" },
    { href: "/dashboard/bills", icon: Receipt, label: "Bills" },
    { href: "/dashboard/analytics", icon: BarChart, label: "Analytics" },
    { href: "/dashboard/blockchain", icon: Blocks, label: "Blockchain" },
  ];
  const distributorNav = [
    { href: "/dashboard/shipments", icon: Truck, label: "Shipments" },
    { href: "/dashboard/analytics", icon: BarChart, label: "Analytics" },
    { href: "/dashboard/blockchain", icon: Blocks, label: "Blockchain" },
  ];
  const pharmacyNav = [
    { href: "/dashboard/inventory", icon: Package, label: "Inventory" },
    { href: "/dashboard/shipments", icon: Truck, label: "Shipments" },
    { href: "/dashboard/needed-drugs", icon: ClipboardList, label: "Needed Drugs" },
    { href: "/dashboard/orders", icon: ShoppingCart, label: "Orders" },
    { href: "/dashboard/bills", icon: Receipt, label: "Bills" },
    { href: "/dashboard/analytics", icon: BarChart, label: "Analytics" },
    { href: "/dashboard/blockchain", icon: Blocks, label: "Blockchain" },
  ];
  const patientNav = [
      { href: "/dashboard/orders", icon: ShoppingCart, label: "My Medications" },
      { href: "/dashboard/bills", icon: Receipt, label: "Bills" },
  ];

  const roleNavs: { [key: string]: { href: string; icon: React.ElementType; label: string }[] } = {
    FDA: fdaNav,
    Manufacturer: manufacturerNav,
    Distributor: distributorNav,
    Pharmacy: pharmacyNav,
    Patient: patientNav,
  };

  const currentNav = user ? roleNavs[user.role] : [];

  return (
    <Sidebar>
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton href="/dashboard" tooltip="Dashboard" isActive={isActive('/dashboard')} variant="outline">
              <Home />
              <span>Dashboard</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          {currentNav.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton href={item.href} tooltip={item.label} isActive={isActive(item.href)} variant="outline">
                <item.icon />
                <span>{item.label}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
         <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton href="/dashboard/settings" tooltip="Settings" isActive={isActive('/dashboard/settings')} variant="outline">
                <Settings />
                <span>Settings</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton href="/dashboard/profile" tooltip="Profile" isActive={isActive('/dashboard/profile')} variant="outline">
                <User />
                <span>Profile</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton onClick={handleLogout} tooltip="Logout" variant="outline">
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
    const { user } = useAuth();
    const pathname = usePathname();
    const isActive = (path: string) => pathname.startsWith(path);
    
    return (
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
             {user?.role === 'Patient' && (
              <nav className="flex items-center gap-4">
                 <Link href="/dashboard" className={`text-sm font-medium ${isActive('/dashboard') && !isActive('/dashboard/orders') && !isActive('/dashboard/bills')  ? 'text-primary' : 'text-muted-foreground'} transition-colors hover:text-primary`}>
                    Dashboard
                </Link>
                <Link href="/dashboard/orders" className={`text-sm font-medium ${isActive('/dashboard/orders') ? 'text-primary' : 'text-muted-foreground'} transition-colors hover:text-primary`}>
                    My Medications
                </Link>
                <Link href="/dashboard/bills" className={`text-sm font-medium ${isActive('/dashboard/bills') ? 'text-primary' : 'text-muted-foreground'} transition-colors hover:text-primary`}>
                    Bills
                </Link>
              </nav>
            )}
            <div className="ml-auto flex items-center gap-4">
                 <FeedbackDialog>
                    <Button variant="outline">
                        <MessageSquare className="mr-2 h-4 w-4" />
                        Feedback
                    </Button>
                </FeedbackDialog>
                <AlertsMenu />
                <UserNav />
            </div>
        </header>
    )
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  
  if (user?.role === 'Patient') {
    return (
        <AuthGuard>
          <AlertsProvider>
            <AppDataProvider>
              <div className="flex flex-col min-h-screen">
                <DashboardHeader />
                 <main className="flex-1 overflow-auto p-4 sm:px-6 sm:py-0">
                    {children}
                 </main>
              </div>
            </AppDataProvider>
          </AlertsProvider>
        </AuthGuard>
    )
  }
  
  return (
    <AuthGuard>
      <AlertsProvider>
        <AppDataProvider>
          <SidebarProvider>
              <DashboardSidebar />
              <SidebarInset className="flex flex-col">
                  <DashboardHeader />
                  <main className="flex-1 overflow-auto p-4 sm:px-6 sm:py-0">
                      {children}
                  </main>
              </SidebarInset>
          </SidebarProvider>
        </AppDataProvider>
      </AlertsProvider>
    </AuthGuard>
  );
}
