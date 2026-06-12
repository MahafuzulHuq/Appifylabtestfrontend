
// Define structure for our Navigation Items
interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  badge?: string;
  isNew?: boolean;
}

interface SuggestedUser {
  id: string | number;
  name: string;
  role: string;
  avatarUrl: string;
}