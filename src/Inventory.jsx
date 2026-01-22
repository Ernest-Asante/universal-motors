import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Car,
  Wrench,
  Settings,
  Search,
  X,
  ChevronRight,
  User,
  Mail,
  Phone,
  MessageSquare
} from 'lucide-react';

// --- CONSTANTS ---
const EXCHANGE_RATE = 14.5;

const CATEGORIES = [
  { id: 'cars', label: 'Cars', icon: Car },
  { id: 'spare-parts', label: 'Spare Parts', icon: Wrench },
  { id: 'accessories', label: 'Accessories', icon: Settings }
];

const BRANDS = ['Toyota', 'Honda', 'Mercedes', 'BMW', 'Tesla', 'Ford', 'Nissan'];

const MODELS = {
  Toyota: ['Corolla', 'RAV4', 'Camry', 'Land Cruiser'],
  Honda: ['Civic', 'CR-V', 'Accord'],
  Mercedes: ['C-Class', 'E-Class', 'GLE'],
  BMW: ['3 Series', 'X5', 'M4'],
  Tesla: ['Model 3', 'Model Y', 'Model S']
};

const CONDITIONS = [
  { id: 'brand-new', label: 'Brand New' },
  { id: 'little-scratches', label: 'Little Scratches' },
  { id: 'used', label: 'Fairly Used' },
  { id: 'refurbished', label: 'Refurbished' }
];

const DUMMY_DATA = [
  // ======================
  // 🚗 CARS (12)
  // ======================
  {
    id: 1,
    category: "cars",
    name: "Toyota Corolla 2019",
    brand: "Toyota",
    model: "Corolla",
    condition: "used",
    price: 16500,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiaLkbDjpHYbcQmYZch26PYUlrzQSisz-vKQ&s" // add car image URL here
  },
  {
    id: 2,
    category: "cars",
    name: "Honda Civic 2020",
    brand: "Honda",
    model: "Civic",
    condition: "used",
    price: 17800,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZzjPZWi6WtMvcCPE5VW_aXbDE7MV3W08J_w&s"
  },
  {
    id: 3,
    category: "cars",
    name: "Hyundai Elantra 2018",
    brand: "Hyundai",
    model: "Elantra",
    condition: "used",
    price: 14200,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTj3INKzkj9e_8c6u-PTxYt4EwZU4vmLFqQSQ&s"
  },
  {
    id: 4,
    category: "cars",
    name: "Kia Cerato 2021",
    brand: "Kia",
    model: "Cerato",
    condition: "new",
    price: 21500,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmi3-Z4Cpf_8gmfeHj01AbsvoE8N6WDJOJQA&s"
  },
  {
    id: 5,
    category: "cars",
    name: "Toyota Camry 2020",
    brand: "Toyota",
    model: "Camry",
    condition: "used",
    price: 24500,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLz4gGWR9eLHIsEx8iOzm7cBjmLmxSoPzyKw&s"
  },
  {
    id: 6,
    category: "cars",
    name: "Nissan Altima 2019",
    brand: "Nissan",
    model: "Altima",
    condition: "used",
    price: 19800,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcl51U66FoGjznIpOGlZf5k-8vsTXG2LNiUA&s"
  },
  {
    id: 7,
    category: "cars",
    name: "Ford Escape 2018",
    brand: "Ford",
    model: "Escape",
    condition: "used",
    price: 18500,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6aBVV96UEh2oymtEn-qne9rud25fEM-aSkg&s"
  },
  {
    id: 8,
    category: "cars",
    name: "Chevrolet Malibu 2020",
    brand: "Chevrolet",
    model: "Malibu",
    condition: "used",
    price: 20200,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWsmFDG_K-Svxg8297ocERyRBuGyYMzTHdIA&s"
  },
  {
    id: 9,
    category: "cars",
    name: "Toyota RAV4 2021",
    brand: "Toyota",
    model: "RAV4",
    condition: "new",
    price: 31500,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT82Ki54QiZm_lPF3TarckFtys3vghcZFgEZA&s"
  },
  {
    id: 10,
    category: "cars",
    name: "Honda CR-V 2019",
    brand: "Honda",
    model: "CR-V",
    condition: "used",
    price: 28900,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYb9FM2mL1uySoN3qYu9YTx_iA_xnhVJ27hQ&s"
  },
  {
    id: 11,
    category: "cars",
    name: "Mazda CX-5 2020",
    brand: "Mazda",
    model: "CX-5",
    condition: "used",
    price: 26500,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYuwzdpGIc9GOKELx3mIK_7l7lbCoEk-ncTw&s"
  },
  {
    id: 12,
    category: "cars",
    name: "BMW 320i 2018",
    brand: "BMW",
    model: "320i",
    condition: "used",
    price: 29800,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0HHjyT6olLAE5SlR4RsD7VSrZc5seVzQXeg&s"
  },

  // ======================
  // 🔧 SPARE PARTS (12)
  // ======================
  {
    id: 13,
    category: "spare-parts",
    name: "Toyota Corolla Brake Pads",
    brand: "Toyota",
    model: "Corolla",
    condition: "new",
    price: 120,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStG1kwuRiFmEYJSgyXwnPJCqJCrOIg5kdj3A&s" // add spare part image URL here
  },
  {
    id: 14,
    category: "spare-parts",
    name: "Honda Civic Oil Filter",
    brand: "Honda",
    model: "Civic",
    condition: "new",
    price: 35,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLalCJ9QCkxtHNmK0nStkyAHzA3u9Vn0Se_Q&s"
  },
  {
    id: 15,
    category: "spare-parts",
    name: "Hyundai Elantra Air Filter",
    brand: "Hyundai",
    model: "Elantra",
    condition: "new",
    price: 40,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAqkbW--JsVJ3SpRu4IP3-93CNiq_lM9wG4w&s"
  },
  {
    id: 16,
    category: "spare-parts",
    name: "Toyota Camry Shock Absorber",
    brand: "Toyota",
    model: "Camry",
    condition: "new",
    price: 280,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSh71D2MGNIWRIUzJm3-1TzGjd0JVbH4tlGzw&s"
  },
  {
    id: 17,
    category: "spare-parts",
    name: "Nissan Altima Radiator",
    brand: "Nissan",
    model: "Altima",
    condition: "new",
    price: 350,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWwBBWblnLAaDjnCy7SH1AxJHptJQTLtACKw&s"
  },
  {
    id: 18,
    category: "spare-parts",
    name: "Ford Escape Alternator",
    brand: "Ford",
    model: "Escape",
    condition: "new",
    price: 420,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwY6ehvmCtGuFxokpSFSkmM3GFWrqbTAx0hQ&s"
  },
  {
    id: 19,
    category: "spare-parts",
    name: "Honda CR-V Spark Plugs",
    brand: "Honda",
    model: "CR-V",
    condition: "new",
    price: 65,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyNi5ykQDnNHI-_oNt2PaWCVcZ-1xmbVyqQQ&s"
  },
  {
    id: 20,
    category: "spare-parts",
    name: "Toyota RAV4 Fuel Pump",
    brand: "Toyota",
    model: "RAV4",
    condition: "new",
    price: 390,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVD9iPkLrOCWzAGYGJJErhz9kpFDRm_Cw4Mg&s"
  },
  {
    id: 21,
    category: "spare-parts",
    name: "Mazda CX-5 Control Arm",
    brand: "Mazda",
    model: "CX-5",
    condition: "new",
    price: 260,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgB5jfwon4GYVtIzOYUNO2a5mowub6pxpUmQ&s"
  },
  {
    id: 22,
    category: "spare-parts",
    name: "BMW 320i Brake Disc",
    brand: "BMW",
    model: "320i",
    condition: "new",
    price: 310,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwNoa4QKerlcMaji3v9x0oJud9ILQFWt1p7w&s"
  },
  {
    id: 23,
    category: "spare-parts",
    name: "Kia Cerato Headlamp",
    brand: "Kia",
    model: "Cerato",
    condition: "new",
    price: 480,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRW8QPXeuhLw74qPdWQWLqHDUQ9ZDDSiLJDxw&s"
  },
  {
    id: 24,
    category: "spare-parts",
    name: "Chevrolet Malibu Battery",
    brand: "Chevrolet",
    model: "Malibu",
    condition: "new",
    price: 220,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkWOqYAktfBW2leq6cMI8KGdHZVLWKFKK2Ew&s"
  },

  // ======================
  // 🎧 ACCESSORIES (12)
  // ======================
  {
    id: 25,
    category: "accessories",
    name: "Leather Seat Covers",
    brand: "Generic",
    model: "Universal",
    condition: "new",
    price: 180,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3AqyZT544ksHf59eaKHNXzyI_xIro40uS9A&s" // add accessory image URL here
  },
  {
    id: 26,
    category: "accessories",
    name: "Car Phone Holder",
    brand: "Generic",
    model: "Universal",
    condition: "new",
    price: 25,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQv6-OQLzh3Znvi3Pac_omoMSHbB7Q--tkg1g&s"
  },
  {
    id: 27,
    category: "accessories",
    name: "Steering Wheel Cover",
    brand: "Generic",
    model: "Universal",
    condition: "new",
    price: 35,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpBHMjtqD1S4aVIRW9AFJlBXGDDJFtgs5JaQ&s"
  },
  {
    id: 28,
    category: "accessories",
    name: "LED Headlight Bulbs",
    brand: "Generic",
    model: "Universal",
    condition: "new",
    price: 90,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDMerg7fobsY6brAdb_QSKye8MBFXeD5nSyw&s"
  },
  {
    id: 29,
    category: "accessories",
    name: "Car Vacuum Cleaner",
    brand: "Generic",
    model: "Universal",
    condition: "new",
    price: 70,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7FWUBXr5YwnWcf2QnF5EC0SHZB-JlD6v1VA&s"
  },
  {
    id: 30,
    category: "accessories",
    name: "Dashboard Camera",
    brand: "Generic",
    model: "Universal",
    condition: "new",
    price: 150,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6PAsrYbQzOl_s119-TbitINq575hNx4M_7Q&s"
  },
  {
    id: 31,
    category: "accessories",
    name: "Bluetooth FM Transmitter",
    brand: "Generic",
    model: "Universal",
    condition: "new",
    price: 45,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRohNY2nW77fNbpTvm60It_Ae_9nSC1bu9_Cg&s"
  },
  {
    id: 32,
    category: "accessories",
    name: "Car Floor Mats",
    brand: "Generic",
    model: "Universal",
    condition: "new",
    price: 85,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTprNwadwHQznI155FI0XakbDg9x0GrCG-TZg&s"
  },
  {
    id: 33,
    category: "accessories",
    name: "Reverse Parking Sensors",
    brand: "Generic",
    model: "Universal",
    condition: "new",
    price: 130,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAubU4kgXWIfqwnwtAm-DB9agkFMumcpVbSA&s"
  },
  {
    id: 34,
    category: "accessories",
    name: "Roof Rack",
    brand: "Generic",
    model: "Universal",
    condition: "new",
    price: 210,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQcztPegYgkpi_Vlafw5f-kTVovdhZEOYTsg&s"
  },
  {
    id: 35,
    category: "accessories",
    name: "Car Air Purifier",
    brand: "Generic",
    model: "Universal",
    condition: "new",
    price: 95,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXwWMK52-osxyna5KtgX7EgDJZgixC2ei7_Q&s"
  },
  {
    id: 36,
    category: "accessories",
    name: "USB Fast Car Charger", 
    brand: "Generic",
    model: "Universal",
    condition: "new",
    price: 20,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR44hcuPqxL7wyjqLVpfi8p25uH5Wlfq2WzCA&s"
  }
];


export default function Inventory() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('cars');
  const [search, setSearch] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedModel, setSelectedModel] = useState('All');
  const [selectedConditions, setSelectedConditions] = useState([]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    setSearch('');
    setSelectedBrand('All');
    setSelectedModel('All');
    setSelectedConditions([]);
  }, [activeTab]);

  const toggleCondition = (id) => {
    setSelectedConditions((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const filteredItems = useMemo(() => {
    return DUMMY_DATA.filter((item) => {
      if (item.category !== activeTab) return false;
      if (selectedBrand !== 'All' && item.brand !== selectedBrand) return false;
      if (selectedModel !== 'All' && item.model !== selectedModel) return false;
      if (activeTab === 'cars' && selectedConditions.length > 0) {
        if (!selectedConditions.includes(item.condition)) return false;
      }
      return item.name.toLowerCase().includes(search.toLowerCase());
    });
  }, [activeTab, selectedBrand, selectedModel, selectedConditions, search]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-black text-slate-900 dark:text-white pb-12">
      {/* NAV */}
      <nav className="sticky top-0 z-50 bg-white dark:bg-neutral-900 border-b dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <button onClick={() => navigate(-1)}>
            <ArrowLeft size={22} />
          </button>

          <div className="flex gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold ${
                  activeTab === cat.id
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-neutral-800'
                }`}
              >
                <cat.icon size={18} />
                <span className="hidden sm:inline">{cat.label}</span>
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl font-black"
          >
            <Car size={18} />
            Request Car
          </button>
        </div>
      </nav>

      {/* FILTER SEARCH */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="space-y-4 mb-8">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              placeholder={`Search ${activeTab}...`}
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white dark:bg-neutral-900 ring-1 ring-slate-200 dark:ring-neutral-800 focus:ring-2 focus:ring-emerald-600 outline-none"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Brand */}
            <select
              className="p-3 rounded-xl bg-white dark:bg-neutral-900 ring-1 ring-slate-200 dark:ring-neutral-800"
              value={selectedBrand}
              onChange={(e) => {
                setSelectedBrand(e.target.value);
                setSelectedModel('All');
              }}
            >
              <option value="All">All Brands</option>
              {BRANDS.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>

            {/* Model */}
            <select
              disabled={selectedBrand === 'All'}
              className="p-3 rounded-xl bg-white dark:bg-neutral-900 ring-1 ring-slate-200 dark:ring-neutral-800 disabled:opacity-50"
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
            >
              <option value="All">All Models</option>
              {(MODELS[selectedBrand] || []).map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>

            {/* Conditions */}
            {activeTab === 'cars' && (
              <div className="flex gap-2 overflow-x-auto">
                {CONDITIONS.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => toggleCondition(c.id)}
                    className={`px-3 py-2 rounded-full text-xs font-bold border whitespace-nowrap ${
                      selectedConditions.includes(c.id)
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'border-neutral-700 text-neutral-400'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-neutral-900 rounded-2xl border dark:border-neutral-800"
            >
              <img
                src={item.image}
                alt={item.name}
                className="aspect-[4/3] object-cover rounded-t-2xl"
              />

              <div className="p-4">
                <h3 className="font-bold text-sm truncate">{item.name}</h3>

                <p className="text-emerald-600 font-black text-lg">
                  ${item.price.toLocaleString()}
                </p>

                <button
                  onClick={() => navigate(`/product/${item.id}`)}
                  className="w-full mt-3 flex items-center justify-center gap-2 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold"
                >
                  More Details
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* REQUEST CAR MODAL (UNCHANGED) */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4">
          <div className="bg-white dark:bg-neutral-900 w-full max-w-lg rounded-2xl p-6 relative">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4"
            >
              <X />
            </button>

            <h2 className="text-xl font-black mb-4 flex items-center gap-2">
              <Car /> Request a Car
            </h2>

            <div className="space-y-3">
              <Input icon={User} placeholder="Your Name" />
              <Input icon={Mail} placeholder="Email Address" />
              <Input icon={Phone} placeholder="Phone Number" />
              <Textarea icon={MessageSquare} placeholder="Describe the car you want..." />

              <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-black">
                Send Request
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* --- REUSABLE INPUTS --- */
function Input({ icon: Icon, ...props }) {
  return (
    <div className="relative">
      <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
      <input
        {...props}
        className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-100 dark:bg-neutral-800 outline-none"
      />
    </div>
  );
}

function Textarea({ icon: Icon, ...props }) {
  return (
    <div className="relative">
      <Icon className="absolute left-3 top-3 text-slate-400" size={18} />
      <textarea
        {...props}
        rows={4}
        className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-100 dark:bg-neutral-800 outline-none resize-none"
      />
    </div>
  );
}
