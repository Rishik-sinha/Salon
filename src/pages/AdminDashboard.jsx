import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  FaHome, FaBoxOpen, FaUsers, FaClipboardCheck, FaSignOutAlt, 
  FaCheck, FaTimes, FaSearch, FaPlus, FaTrash 
} from "react-icons/fa";

// --- 1. CLAIMS TAB ---
const ClaimsView = () => {
  const [claims, setClaims] = useState([
    { id: 1, user: "Rishik Sinha", orderId: "404-1234567", amount: "50", status: "Pending" },
    { id: 2, user: "Amit Kumar", orderId: "404-9876543", amount: "20", status: "Pending" },
    { id: 3, user: "Sneha Roy", orderId: "404-5566778", amount: "100", status: "Verified" },
  ]);

  const handleClaim = (id, action) => {
    setClaims(claims.map(c => c.id === id ? { ...c, status: action === "approve" ? "Verified" : "Rejected" } : c));
  };

  return (
    <div className="bg-white shadow-sm border border-[#EADCC4] p-6 relative">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-serif italic text-[#3A3430]">Reward Claims</h3>
        <div className="relative">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"/>
            <input type="text" placeholder="Search Order ID" className="bg-[#F9F7F2] border border-[#EADCC4] py-2 pl-9 pr-4 text-xs focus:border-[#3A3430] outline-none text-[#3A3430] w-64"/>
        </div>
      </div>
      
      <table className="w-full text-left">
        <thead>
          <tr className="text-gray-400 text-[10px] uppercase tracking-widest border-b border-gray-100">
            <th className="pb-4">User</th>
            <th className="pb-4">Order ID</th>
            <th className="pb-4">Coins</th>
            <th className="pb-4">Status</th>
            <th className="pb-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="text-sm text-[#3A3430]">
          {claims.map((claim) => (
            <tr key={claim.id} className="border-b border-gray-50 hover:bg-[#F9F7F2] transition-colors">
              <td className="py-4 font-bold">{claim.user}</td>
              <td className="py-4 font-mono text-xs text-gray-500">{claim.orderId}</td>
              <td className="py-4 text-[#ff8901] font-bold">{claim.amount}</td>
              <td className="py-4">
                <span className={`px-2 py-1 text-[10px] font-bold uppercase tracking-wider 
                  ${claim.status === "Verified" ? "bg-green-100 text-green-700" : 
                    claim.status === "Pending" ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-700"}`}>
                  {claim.status}
                </span>
              </td>
              <td className="py-4 text-right">
                {claim.status === "Pending" ? (
                    <div className="flex justify-end gap-2">
                        <button onClick={() => handleClaim(claim.id, "approve")} className="text-green-600 hover:scale-110"><FaCheck /></button>
                        <button onClick={() => handleClaim(claim.id, "reject")} className="text-red-600 hover:scale-110"><FaTimes /></button>
                    </div>
                ) : (
                    <span className="text-gray-400 text-xs italic">Completed</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// --- 2. PRODUCTS TAB ---
const ProductsView = () => {
  const [products, setProducts] = useState([
    { id: 1, name: "Philips Trimmer", price: "1499", coins: "50" },
    { id: 2, name: "Beardo Oil", price: "350", coins: "20" },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: "", price: "", coins: "", link: "" });

  const handleAddProduct = (e) => {
    e.preventDefault();
    setProducts([...products, { id: products.length + 1, ...newProduct }]);
    setNewProduct({ name: "", price: "", coins: "", link: "" });
    setShowAddModal(false);
  };

  const handleDelete = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-serif italic text-[#3A3430]">Store Inventory</h3>
        <button 
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 bg-[#3A3430] text-white px-6 py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-[#ff8901] transition-colors shadow-lg">
          <FaPlus /> Add Product
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="relative group bg-white p-6 shadow-sm border border-[#EADCC4] hover:shadow-xl transition-all">
             <div className="flex justify-between items-start">
                <div>
                    <h4 className="font-serif text-lg font-bold text-[#3A3430]">{product.name}</h4>
                    <p className="text-xs text-[#ff8901] font-bold uppercase tracking-wider mt-1">Reward: {product.coins} Coins</p>
                </div>
                <div className="text-right">
                    <p className="font-bold text-[#3A3430]">₹{product.price}</p>
                    <button 
                        onClick={() => handleDelete(product.id)}
                        className="text-red-400 text-[10px] font-bold uppercase hover:text-red-600 mt-2 flex items-center gap-1 ml-auto">
                        <FaTrash /> Remove
                    </button>
                </div>
             </div>
          </div>
        ))}
      </div>

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-[#3A3430]/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white p-8 w-full max-w-lg shadow-2xl relative border-t-4 border-[#3A3430]">
            <h3 className="text-2xl font-serif italic mb-6 text-[#3A3430]">Add Affiliate Product</h3>
            <form onSubmit={handleAddProduct} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Product Name</label>
                <input type="text" required className="w-full bg-[#F9F7F2] border-b border-[#3A3430] p-2 outline-none text-[#3A3430]"
                  value={newProduct.name} onChange={(e) => setNewProduct({...newProduct, name: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Price (₹)</label>
                  <input type="number" required className="w-full bg-[#F9F7F2] border-b border-[#3A3430] p-2 outline-none text-[#3A3430]"
                    value={newProduct.price} onChange={(e) => setNewProduct({...newProduct, price: e.target.value})} />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Coin Reward</label>
                  <input type="number" required className="w-full bg-[#F9F7F2] border-b border-[#3A3430] p-2 outline-none text-[#3A3430]"
                    value={newProduct.coins} onChange={(e) => setNewProduct({...newProduct, coins: e.target.value})} />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Affiliate Link</label>
                <input type="url" placeholder="https://amazon.in/..." required className="w-full bg-[#F9F7F2] border-b border-[#3A3430] p-2 outline-none text-[#3A3430]"
                  value={newProduct.link} onChange={(e) => setNewProduct({...newProduct, link: e.target.value})} />
              </div>
              
              <div className="flex gap-3 mt-8">
                <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 py-3 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-[#3A3430]">Cancel</button>
                <button type="submit" className="flex-1 bg-[#3A3430] text-white py-3 text-xs font-bold uppercase tracking-widest hover:bg-[#ff8901]">Publish Product</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// --- 3. USERS TAB ---
const UsersView = () => {
    return (
        <div className="bg-white shadow-sm border border-[#EADCC4] p-6">
            <h3 className="text-xl font-serif italic text-[#3A3430] mb-6">Registered Users</h3>
            <div className="space-y-4">
                {[1,2,3,4].map((i) => (
                    <div key={i} className="flex justify-between items-center border-b border-gray-100 pb-4 last:border-0 hover:bg-[#F9F7F2] p-2 transition-colors">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-[#EADCC4] flex items-center justify-center text-[#3A3430] font-bold font-serif">
                                U{i}
                            </div>
                            <div>
                                <p className="font-bold text-[#3A3430]">User #{100+i}</p>
                                <p className="text-xs text-gray-400">user{i}@example.com</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="font-bold text-[#ff8901]">{i*50} Coins</p>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-green-600">Active</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

// --- MAIN ADMIN LAYOUT ---
const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("userRole");
    window.dispatchEvent(new Event("authChange")); 
    navigate("/");
  };

  const renderContent = () => {
    switch (activeTab) {
      case "Claims": return <ClaimsView />;
      case "Products": return <ProductsView />;
      case "Users": return <UsersView />;
      default:
        return (
          <>
            {/* Dashboard Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-[#3A3430] p-6 text-white shadow-xl relative overflow-hidden group cursor-pointer" onClick={() => setActiveTab("Claims")}>
                    <div className="absolute -right-6 -top-6 w-24 h-24 bg-[#ff8901] rounded-full opacity-20 group-hover:scale-150 transition-transform duration-700"></div>
                    <p className="text-[10px] font-bold uppercase tracking-widest opacity-70">Pending Claims</p>
                    <h3 className="text-4xl font-serif mt-2">2</h3>
                </div>
                <div className="bg-white p-6 border border-[#EADCC4] shadow-sm">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Total Revenue</p>
                    <h3 className="text-3xl font-serif text-[#3A3430] mt-2">₹45,200</h3>
                </div>
                <div className="bg-white p-6 border border-[#EADCC4] shadow-sm cursor-pointer" onClick={() => setActiveTab("Users")}>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Active Users</p>
                    <h3 className="text-3xl font-serif text-[#3A3430] mt-2">1,204</h3>
                </div>
            </div>
            {/* Default View below cards */}
            <ClaimsView />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F7F2] flex font-sans text-[#3A3430]">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-[#EADCC4] flex flex-col fixed h-full z-10">
        <div className="p-8 border-b border-[#EADCC4]">
          <h1 className="text-2xl font-serif font-bold italic">
            SAL<span className="text-[#ff8901]">OON</span>
            <span className="block text-[10px] font-sans font-bold uppercase tracking-widest text-red-500 mt-1">Admin Panel</span>
          </h1>
        </div>

        <nav className="flex-1 p-6 space-y-2">
          {["Dashboard", "Claims", "Products", "Users"].map((item) => (
            <button
              key={item}
              onClick={() => setActiveTab(item)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-xs font-bold uppercase tracking-widest transition-all ${
                activeTab === item 
                ? "bg-[#3A3430] text-white shadow-lg" 
                : "text-gray-400 hover:bg-[#F9F7F2] hover:text-[#3A3430]"
              }`}
            >
              {item === "Dashboard" && <FaHome />}
              {item === "Claims" && <FaClipboardCheck />}
              {item === "Products" && <FaBoxOpen />}
              {item === "Users" && <FaUsers />}
              {item}
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-[#EADCC4]">
          <button onClick={handleLogout} className="flex items-center gap-3 text-gray-400 px-4 py-3 text-xs font-bold uppercase tracking-widest hover:text-red-500 w-full text-left">
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8 md:p-12">
        <header className="mb-12">
          <h2 className="text-4xl font-serif italic text-[#3A3430]">{activeTab}</h2>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-2">Welcome back, Admin.</p>
        </header>

        {renderContent()}
      </main>
    </div>
  );
};

export default AdminDashboard;