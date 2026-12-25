import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  History,
  Boxes
} from "lucide-react";
const Sidebar = () => {
  const links = [
    { name: "Dashboard", path: "/", icon: LayoutDashboard },
    { name: "Products", path: "/products", icon: Package },
    { name: "Sales", path: "/sales", icon: ShoppingCart },
    { name: "Transactions", path: "/transactions", icon: History }
  ];
  return (
    <aside className="sidebar">
      <h2 className="brand">
        <Boxes size={25} />
        StockWise
      </h2>
      <p className="menu-label">MAIN MENU</p>
      <nav>
        {links.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            <Icon size={19} />
            <span>{name}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-footer">
        Inventory Management
      </div>
    </aside>
  );
};
export default Sidebar;