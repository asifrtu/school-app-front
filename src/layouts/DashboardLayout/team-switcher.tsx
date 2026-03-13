import Logo from "@/components/common/logo-sidebar";
import { SidebarMenu, SidebarMenuItem } from "@/components/ui/sidebar";

export function TeamSwitcher() {
  
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <Logo />
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
