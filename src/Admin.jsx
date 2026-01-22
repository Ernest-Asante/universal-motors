import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Trash2, 
  Car, 
  Settings, 
  Package, 
  X, 
  Upload, 
  Check, 
  Search,
  MessageSquare,
  LayoutDashboard
} from 'lucide-react';

// --- Mock Data ---
const INITIAL_REQUESTS = [
  { id: 1, name: "Toyota Camry 2022", budget: "$25,000", client: "John Doe", date: "2023-10-24" },
  { id: 2, name: "V8 Engine Block", budget: "$1,200", client: "Sarah Smith", date: "2023-10-23" },
  { id: 3, name: "Tesla Model 3 Rim", budget: "$450", client: "Mike Ross", date: "2023-10-22" },
];

const INITIAL_PRODUCTS = [
  { id: 1, name: "Mercedes Benz G63", brand: "Mercedes", price: "$150,000", type: "car", image: "https://picsum.photos/seed/car1/400/300" },
  { id: 2, name: "Brembo Brake Pads", brand: "Brembo", price: "$200", type: "parts", image: "https://picsum.photos/seed/part1/400/300" },
  { id: 3, name: "Leather Seat Covers", brand: "AutoLux", price: "$120", type: "accessories", image: "https://picsum.photos/seed/acc1/400/300" },
  { id: 4, name: "BMW M4 Bumper", brand: "BMW", price: "$800", type: "parts", image: "https://picsum.photos/seed/part2/400/300" },
];

export default function Admin() {
  const [activeTab, setActiveTab] = useState('requests'); // 'requests' or 'products'
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [requests, setRequests] = useState(INITIAL_REQUESTS);

  // Form State
  const [form, setForm] = useState({
    type: 'car',
    name: '',
    brand: '',
    model: '',
    price: '',
    description: '',
    conditions: [],
    fuel: 'petrol',
    driveType: 'AWD',
    engineType: 'V6',
    images: []
  });

  // Handlers
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map(file => URL.createObjectURL(file));
    setForm({ ...form, images: [...form.images, ...newImages] });
  };

  const toggleCondition = (cond) => {
    const current = form.conditions.includes(cond)
      ? form.conditions.filter(c => c !== cond)
      : [...form.conditions, cond];
    setForm({ ...form, conditions: current });
  };

  const handlePost = (e) => {
    e.preventDefault();
    const newProduct = {
      id: Date.now(),
      name: `${form.brand} ${form.name}`,
      brand: form.brand,
      price: `$${form.price}`,
      type: form.type,
      image: form.images[0] || `https://picsum.photos/seed/${Date.now()}/400/300`
    };
    setProducts([newProduct, ...products]);
    setIsModalOpen(false);
    setForm({ type: 'car', name: '', brand: '', model: '', price: '', description: '', conditions: [], fuel: 'petrol', driveType: 'AWD', engineType: 'V6', images: [] });
  };

  const deleteProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-black text-slate-100 font-sans">
      {/* AppBar */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-slate-950 border-b border-slate-900 flex items-center justify-between px-4 md:px-8 z-40">
        <div className="flex items-center gap-2">
          <div className="bg-emerald-600 p-1.5 rounded-lg">
            <Car size={24} className="text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tight hidden sm:block">AutoVault Admin</h1>
        </div>

        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 transition-colors px-4 py-2 rounded-full font-bold shadow-lg shadow-emerald-900/20"
        >
          <Plus size={18} />
          <span className="hidden sm:inline">Upload Product</span>
          <span className="sm:hidden">Upload</span>
        </button>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto">
        
        {/* Top Navigation Tabs */}
        <div className="flex border-b border-slate-900 mb-8">
          <button 
            onClick={() => setActiveTab('requests')}
            className={`px-6 py-3 font-bold transition-all relative ${activeTab === 'requests' ? 'text-emerald-500' : 'text-slate-500 hover:text-slate-200'}`}
          >
            <div className="flex items-center gap-2">
              <MessageSquare size={18} />
              Requests
            </div>
            {activeTab === 'requests' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500" />}
          </button>
          <button 
            onClick={() => setActiveTab('products')}
            className={`px-6 py-3 font-bold transition-all relative ${activeTab === 'products' ? 'text-emerald-500' : 'text-slate-500 hover:text-slate-200'}`}
          >
            <div className="flex items-center gap-2">
              <Package size={18} />
              Products
            </div>
            {activeTab === 'products' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500" />}
          </button>
        </div>

        {/* Views */}
        {activeTab === 'requests' ? (
          <div className="grid gap-4">
            {requests.map(req => (
              <div key={req.id} className="bg-slate-950 p-5 rounded-xl border border-slate-900 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-white">{req.name}</h3>
                  <p className="text-slate-500 text-sm">Requested by <span className="text-emerald-400">{req.client}</span> on {req.date}</p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-xs text-slate-600 uppercase tracking-wider">Budget</p>
                    <p className="text-xl font-bold text-emerald-400">{req.budget}</p>
                  </div>
                  <button className="bg-slate-900 hover:bg-slate-800 p-2 rounded-lg text-slate-400">
                    <MessageSquare size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {products.map(prod => (
              <div key={prod.id} className="group bg-slate-950 rounded-2xl border border-slate-900 overflow-hidden hover:border-emerald-500/50 transition-all">
                <div className="aspect-[4/3] relative overflow-hidden">
                  <img src={prod.image} alt={prod.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100" />
                  <div className="absolute top-2 right-2 bg-black/80 backdrop-blur-md px-2 py-1 rounded text-[10px] uppercase font-bold text-emerald-400 border border-emerald-500/20">
                    {prod.type}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-white truncate mb-1">{prod.name}</h3>
                  <p className="text-emerald-500 font-bold mb-4">{prod.price}</p>
                  <button 
                    onClick={() => deleteProduct(prod.id)}
                    className="w-full flex items-center justify-center gap-2 bg-red-500/10 hover:bg-red-600 text-red-500 hover:text-white py-2 rounded-lg transition-all text-sm font-bold"
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Upload Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={() => setIsModalOpen(false)} />
          <div className="relative bg-slate-950 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-slate-900 shadow-2xl flex flex-col">
            
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-900 flex justify-between items-center sticky top-0 bg-slate-950 z-10">
              <h2 className="text-xl font-bold">Post New Product</h2>
              <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-900 rounded-full text-slate-500">
                <X size={24} />
              </button>
            </div>

            {/* Modal Body */}
            <form onSubmit={handlePost} className="p-6 space-y-8">
              
              {/* Type Selection */}
              <div>
                <label className="block text-sm font-bold text-slate-500 mb-3 uppercase tracking-widest">Category</label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'car', icon: Car, label: 'Car' },
                    { id: 'parts', icon: Settings, label: 'Spare Parts' },
                    { id: 'accessories', icon: Package, label: 'Accessories' }
                  ].map(cat => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setForm({ ...form, type: cat.id })}
                      className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${form.type === cat.id ? 'border-emerald-600 bg-emerald-600/10 text-emerald-400' : 'border-slate-900 bg-slate-900/50 text-slate-600 hover:border-slate-800'}`}
                    >
                      <cat.icon size={24} className="mb-2" />
                      <span className="text-xs font-bold">{cat.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Basic Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-500 uppercase tracking-tight">Brand Name</label>
                  <input 
                    required 
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none transition-all text-white" 
                    placeholder="e.g. Toyota, BMW"
                    value={form.brand}
                    onChange={e => setForm({...form, brand: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-500 uppercase tracking-tight">Model Name</label>
                  <input 
                    required 
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none transition-all text-white" 
                    placeholder="e.g. Camry, M4"
                    value={form.model}
                    onChange={e => setForm({...form, model: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-500 uppercase tracking-tight">Product Name</label>
                  <input 
                    required 
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none transition-all text-white" 
                    placeholder="Brief display name"
                    value={form.name}
                    onChange={e => setForm({...form, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-500 uppercase tracking-tight">Price ($)</label>
                  <input 
                    required 
                    type="number"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none transition-all text-white font-mono" 
                    placeholder="0.00"
                    value={form.price}
                    onChange={e => setForm({...form, price: e.target.value})}
                  />
                </div>
              </div>

              {/* Car Specific Specs */}
              {form.type === 'car' && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-4 bg-black rounded-2xl border border-slate-900">
                  <div className="space-y-2">
                    <label className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">Fuel Type</label>
                    <select 
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2 py-2 text-sm outline-none text-slate-300 focus:border-emerald-500"
                      value={form.fuel}
                      onChange={e => setForm({...form, fuel: e.target.value})}
                    >
                      <option>Petrol</option>
                      <option>Diesel</option>
                      <option>Electric</option>
                      <option>Hybrid</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">Drive Type</label>
                    <select 
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2 py-2 text-sm outline-none text-slate-300 focus:border-emerald-500"
                      value={form.driveType}
                      onChange={e => setForm({...form, driveType: e.target.value})}
                    >
                      <option>AWD</option>
                      <option>FWD</option>
                      <option>RWD</option>
                      <option>4WD</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">Engine Type</label>
                    <select 
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2 py-2 text-sm outline-none text-slate-300 focus:border-emerald-500"
                      value={form.engineType}
                      onChange={e => setForm({...form, engineType: e.target.value})}
                    >
                      <option>V4</option>
                      <option>V6</option>
                      <option>V8</option>
                      <option>V12</option>
                      <option>Electric Motor</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Conditions (Multiple Selection) */}
              <div>
                <label className="block text-sm font-bold text-slate-500 mb-3 uppercase tracking-widest">Conditions</label>
                <div className="flex flex-wrap gap-2">
                  {['Brand New', 'Fairly Used', 'Scratched', 'Classic', 'Needs Repair', 'Certified'].map(cond => (
                    <button
                      key={cond}
                      type="button"
                      onClick={() => toggleCondition(cond)}
                      className={`px-4 py-2 rounded-full border text-xs font-bold transition-all flex items-center gap-2 ${form.conditions.includes(cond) ? 'bg-emerald-600 border-emerald-500 text-white' : 'bg-slate-900 border-slate-800 text-slate-500 hover:border-slate-700 hover:text-slate-300'}`}
                    >
                      {form.conditions.includes(cond) && <Check size={14} />}
                      {cond}
                    </button>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-500 uppercase tracking-widest">Description</label>
                <textarea 
                  rows={4}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none transition-all resize-none text-white" 
                  placeholder="Tell us more about the product..."
                  value={form.description}
                  onChange={e => setForm({...form, description: e.target.value})}
                />
              </div>

              {/* Images */}
              <div className="space-y-4">
                <label className="text-sm font-bold text-slate-500 uppercase tracking-widest">Images</label>
                <div className="flex flex-wrap gap-4">
                  {form.images.map((img, idx) => (
                    <div key={idx} className="w-24 h-24 rounded-xl border border-slate-800 overflow-hidden relative group">
                      <img src={img} className="w-full h-full object-cover" />
                      <button 
                        type="button"
                        onClick={() => setForm({...form, images: form.images.filter((_, i) => i !== idx)})}
                        className="absolute inset-0 bg-red-600/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                  <label className="w-24 h-24 rounded-xl border-2 border-dashed border-slate-800 flex flex-col items-center justify-center text-slate-600 hover:border-emerald-600 hover:text-emerald-500 cursor-pointer transition-all bg-slate-900/50">
                    <Upload size={20} className="mb-1" />
                    <span className="text-[10px] font-bold">ADD</span>
                    <input type="file" multiple className="hidden" onChange={handleImageChange} accept="image/*" />
                  </label>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 flex gap-3 sticky bottom-0 bg-slate-950 pb-2 border-t border-slate-900 mt-4">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-6 py-4 rounded-2xl font-bold bg-slate-900 hover:bg-slate-800 text-slate-400 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-[2] px-6 py-4 rounded-2xl font-bold bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl shadow-emerald-900/40 transition-all active:scale-[0.98]"
                >
                  Post Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}