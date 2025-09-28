import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { useAuth } from '@/hooks/useAuth';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import { BookOpen, Folder, FolderKanban, LayoutDashboard, Megaphone, MessageSquareWarning, Notebook, Users } from 'lucide-react';
import AppLogo from './app-logo';

// All navigation items with roles
const allNavItems: NavItem[] = [
    // SuperAdmin only items
    // {
    //     title: 'Super Admin Dashboard',
    //     href: '/dashboard',
    //     icon: LayoutGrid,
    //     roles: ['superadmin'], // Only SuperAdmin can see this
    // },
    {
        title: 'Manage Users',
        href: '/users',
        icon: FolderKanban,
        roles: ['superadmin'], // Only SuperAdmin can see this
    },
    {
        title: 'Manage Roles',
        href: '/roles',
        icon: Notebook,
        roles: ['superadmin'], // Only SuperAdmin can see this
    },
    // Admin items
    {
        title: 'Admin Dashboard',
        href: '/admin/dashboard',
        icon: LayoutDashboard,
        roles: ['admin', 'superadmin'],
    },
    {
        title: 'Residents',
        href: '/admin/residents',
        icon: Users,
        roles: ['admin', 'superadmin'],
    },
    {
        title: 'Announcements',
        href: '/admin/announcements',
        icon: BookOpen,
        roles: ['admin', 'superadmin'],
    },
    {
        title: 'Complaints',
        href: '/admin/complaints',
        icon: MessageSquareWarning,
        roles: ['admin', 'superadmin'],
    },
    {
        title: 'Disaster Reports',
        href: '/admin/disaster-reports',
        icon: Megaphone,
        roles: ['admin', 'superadmin'],
    },

    // Resident User items
    {
        title: 'Resident Dashboard',
        href: '/residentuser/dashboard',
        icon: LayoutDashboard,
        roles: ['user'],
    },
    {
        title: 'Announcements',
        href: '/residentuser/announcements',
        icon: BookOpen,
        roles: ['user'],
    },
    {
        title: 'Complaints',
        href: '/residentuser/complaints',
        icon: MessageSquareWarning,
        roles: ['user'],
    },
    {
        title: 'Disaster Reports',
        href: '/residentuser/disaster-reports',
        icon: Megaphone,
        roles: ['user'],
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'Repository',
        href: 'https://github.com/laravel/react-starter-kit',
        icon: Folder,
    },
    {
        title: 'Documentation',
        href: 'https://laravel.com/docs/starter-kits#react',
        icon: BookOpen,
    },
];

export function AppSidebar() {
    const { hasAnyRole } = useAuth();

    // Filter navigation items based on user roles
    const filteredNavItems = allNavItems.filter((item) => {
        // If no roles specified, show to everyone (authenticated)
        if (!item.roles || item.roles.length === 0) {
            return true;
        }

        // Check if user has any of the required roles
        return hasAnyRole(item.roles);
    });

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/dashboard" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={filteredNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
