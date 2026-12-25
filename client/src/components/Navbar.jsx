import { Search } from "lucide-react";
const Navbar = () => {
  return (
    <header className="navbar">
      <div>
        <h2>Inventory Overview</h2>
        <p>Manage your store efficiently.</p>
      </div>
      <div className="navbar-right">
        <div className="profile">
          <Search size={17} />
          <span>Admin</span>
        </div>
      </div>
    </header>
  );
};
export default Navbar;