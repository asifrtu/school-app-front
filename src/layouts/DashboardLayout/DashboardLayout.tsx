import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'
import AppSidebar from './app-sidebar'
import SidebarHeader from './sidebar-header'
import { Outlet } from 'react-router-dom'

export default function DashboardLayout() {
  return (
    <div className="dark:bg-black dark:text-white flex h-screen w-full flex-col fixed-inset-0">
      <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        {/* Sidebar Header */} 
        <SidebarHeader />
        {/* Pages render here */}
          <Outlet />
      </SidebarInset>
    </SidebarProvider>
    </div>
  )
}
