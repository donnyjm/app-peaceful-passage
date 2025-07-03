import { cn } from "@/lib/utils";
import { 
  Home, 
  CheckSquare, 
  FileText, 
  TrendingUp, 
  HelpCircle 
} from "lucide-react";

const navigation = [
  { name: 'Dashboard', href: '#', icon: Home, current: true },
  { name: 'Tasks', href: '#', icon: CheckSquare, current: false },
  { name: 'Documents', href: '#', icon: FileText, current: false },
  { name: 'Progress', href: '#', icon: TrendingUp, current: false },
  { name: 'Help & Support', href: '#', icon: HelpCircle, current: false },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white shadow-sm border-r border-border">
      <nav className="p-6">
        <div className="space-y-2">
          {navigation.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                  item.current
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <Icon className="mr-3 h-5 w-5" />
                {item.name}
              </a>
            );
          })}
        </div>
      </nav>
    </aside>
  );
}
