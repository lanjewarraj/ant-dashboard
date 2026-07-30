import {
  Compass,
  PenSquare,
  LayoutGrid,
  UserCircle2,
  CheckCircle2,
  AlertTriangle,
  User,
  Paintbrush,
  ChevronDown,
  PanelLeftClose,
} from "lucide-react";
import {useState} from 'react';

export default function ListItem() {
	const navItems = [
	  {
		icon: Compass,
		label: "Dashboard",
		children: ["Analysis", "Monitor", "Workplace"],
		active: true,
	  },
	  { icon: PenSquare, label: "Form", children: ["Test 1", "Test 2"] },
	  { icon: LayoutGrid, label: "List", children: [] },
	  { icon: UserCircle2, label: "Profile", children: [] },
	  { icon: CheckCircle2, label: "Result", children: [] },
	  { icon: AlertTriangle, label: "Exception", children: [] },
	  { icon: User, label: "Account", children: [] },
	  { icon: Paintbrush, label: "Graphic Editor", children: [] },
	];
	const [openMenu, setOpenMenu] = useState("Dashboard");
	return (
		
		<nav className="flex-1 overflow-y-auto px-2 pt-2 shadow-sm">
			{navItems.map((item) => {
          const Icon = item.icon;
          const isOpen = openMenu === item.label;
          return (
            <div key={item.label} className="mb-0.5">
              <button
                onClick={() =>
                  setOpenMenu(isOpen ? "" : item.label)
                }
                className={`flex w-full items-center justify-between rounded-md px-3 py-2.5 text-[13px] transition-colors ${
                  item.active
                    ? "bg-blue font-medium text-brand"
                    : "text-black"
                }`}
              >
                <span className="flex items-center gap-2.5 text-black">
                  <Icon size={16} strokeWidth={1.8} />
                  {item.label}
                </span>
                {item.children.length > 0 && (
                  <ChevronDown
                    size={14}
                    className={`transition-transform text-black ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                )}
              </button>

              {isOpen && item.children.length > 0 && (
                <div className="ml-4 mt-0.5 pl-4">
                  {item.children.map((child) => (
                    <a
                      key={child}
                      href="#"
                      className={`block rounded-md px-3 py-2 text-[13px] ${
                        child === "Analysis"
                          ? "bg-blue font-medium text-black"
                          : "text-black"
                      }`}
                    >
                      {child}
                    </a>
                  ))}
                </div>
              )}
            </div>
          );
        })}
		</nav>
	)
}