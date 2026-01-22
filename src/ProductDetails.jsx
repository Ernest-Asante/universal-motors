import React, { useMemo, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  X,
  Phone,
  MessageCircle
} from 'lucide-react';

/* =======================
   DUMMY DATA (AS PROVIDED)
======================= */

const EXCHANGE_RATE = 14.5;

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
    fuel: "Petrol",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiaLkbDjpHYbcQmYZch26PYUlrzQSisz-vKQ&s"
  },
  {
    id: 2,
    category: "cars",
    name: "Honda Civic 2020",
    brand: "Honda",
    model: "Civic",
    condition: "used",
    price: 17800,
    fuel: "Petrol",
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
    fuel: "Petrol",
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
    fuel: "Petrol",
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
    fuel: "Petrol",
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
    fuel: "Petrol",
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
    fuel: "Petrol",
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
    fuel: "Petrol",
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
    fuel: "Petrol",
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
    fuel: "Petrol",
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
    fuel: "Diesel",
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
    fuel: "Petrol",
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
    fuel: "N/A",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStG1kwuRiFmEYJSgyXwnPJCqJCrOIg5kdj3A&s"
  },
  {
    id: 14,
    category: "spare-parts",
    name: "Honda Civic Oil Filter",
    brand: "Honda",
    model: "Civic",
    condition: "new",
    price: 35,
    fuel: "N/A",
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
    fuel: "N/A",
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
    fuel: "N/A",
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
    fuel: "N/A",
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
    fuel: "N/A",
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
    fuel: "N/A",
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
    fuel: "N/A",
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
    fuel: "N/A",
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
    fuel: "N/A",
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
    fuel: "N/A",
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
    fuel: "N/A",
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
    fuel: "N/A",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3AqyZT544ksHf59eaKHNXzyI_xIro40uS9A&s"
  },
  {
    id: 26,
    category: "accessories",
    name: "Car Phone Holder",
    brand: "Generic",
    model: "Universal",
    condition: "new",
    price: 25,
    fuel: "N/A",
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
    fuel: "N/A",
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
    fuel: "N/A",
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
    fuel: "N/A",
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
    fuel: "N/A",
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
    fuel: "N/A",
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
    fuel: "N/A",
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
    fuel: "N/A",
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
    fuel: "N/A",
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
    fuel: "N/A",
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
    fuel: "N/A",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR44hcuPqxL7wyjqLVpfi8p25uH5Wlfq2WzCA&s"
  }
];

/* =======================
   PRODUCT DETAILS PAGE
======================= */

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [activeImage, setActiveImage] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);

  const product = useMemo(
    () => DUMMY_DATA.find((item) => item.id === Number(id)),
    [id]
  );

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        Product not found
      </div>
    );
  }

  const IMAGES_BY_ID = {
    1: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiaLkbDjpHYbcQmYZch26PYUlrzQSisz-vKQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiaLkbDjpHYbcQmYZch26PYUlrzQSisz-vKQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiaLkbDjpHYbcQmYZch26PYUlrzQSisz-vKQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiaLkbDjpHYbcQmYZch26PYUlrzQSisz-vKQ&s"
    ],
    2: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZzjPZWi6WtMvcCPE5VW_aXbDE7MV3W08J_w&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZzjPZWi6WtMvcCPE5VW_aXbDE7MV3W08J_w&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZzjPZWi6WtMvcCPE5VW_aXbDE7MV3W08J_w&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZzjPZWi6WtMvcCPE5VW_aXbDE7MV3W08J_w&s"
    ],
    3: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTj3INKzkj9e_8c6u-PTxYt4EwZU4vmLFqQSQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTj3INKzkj9e_8c6u-PTxYt4EwZU4vmLFqQSQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTj3INKzkj9e_8c6u-PTxYt4EwZU4vmLFqQSQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTj3INKzkj9e_8c6u-PTxYt4EwZU4vmLFqQSQ&s"
    ],
    4: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmi3-Z4Cpf_8gmfeHj01AbsvoE8N6WDJOJQA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmi3-Z4Cpf_8gmfeHj01AbsvoE8N6WDJOJQA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmi3-Z4Cpf_8gmfeHj01AbsvoE8N6WDJOJQA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmi3-Z4Cpf_8gmfeHj01AbsvoE8N6WDJOJQA&s"
    ],
    5: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLz4gGWR9eLHIsEx8iOzm7cBjmLmxSoPzyKw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLz4gGWR9eLHIsEx8iOzm7cBjmLmxSoPzyKw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLz4gGWR9eLHIsEx8iOzm7cBjmLmxSoPzyKw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLz4gGWR9eLHIsEx8iOzm7cBjmLmxSoPzyKw&s"
    ],
    6: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcl51U66FoGjznIpOGlZf5k-8vsTXG2LNiUA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcl51U66FoGjznIpOGlZf5k-8vsTXG2LNiUA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcl51U66FoGjznIpOGlZf5k-8vsTXG2LNiUA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcl51U66FoGjznIpOGlZf5k-8vsTXG2LNiUA&s"
    ],
    7: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6aBVV96UEh2oymtEn-qne9rud25fEM-aSkg&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6aBVV96UEh2oymtEn-qne9rud25fEM-aSkg&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6aBVV96UEh2oymtEn-qne9rud25fEM-aSkg&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6aBVV96UEh2oymtEn-qne9rud25fEM-aSkg&s"
    ],
    8: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWsmFDG_K-Svxg8297ocERyRBuGyYMzTHdIA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWsmFDG_K-Svxg8297ocERyRBuGyYMzTHdIA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWsmFDG_K-Svxg8297ocERyRBuGyYMzTHdIA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWsmFDG_K-Svxg8297ocERyRBuGyYMzTHdIA&s"
    ],
    9: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT82Ki54QiZm_lPF3TarckFtys3vghcZFgEZA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT82Ki54QiZm_lPF3TarckFtys3vghcZFgEZA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT82Ki54QiZm_lPF3TarckFtys3vghcZFgEZA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT82Ki54QiZm_lPF3TarckFtys3vghcZFgEZA&s"
    ],
    10: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYb9FM2mL1uySoN3qYu9YTx_iA_xnhVJ27hQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYb9FM2mL1uySoN3qYu9YTx_iA_xnhVJ27hQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYb9FM2mL1uySoN3qYu9YTx_iA_xnhVJ27hQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYb9FM2mL1uySoN3qYu9YTx_iA_xnhVJ27hQ&s"
    ],
  
    11: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYuwzdpGIc9GOKELx3mIK_7l7lbCoEk-ncTw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYuwzdpGIc9GOKELx3mIK_7l7lbCoEk-ncTw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYuwzdpGIc9GOKELx3mIK_7l7lbCoEk-ncTw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYuwzdpGIc9GOKELx3mIK_7l7lbCoEk-ncTw&s"
    ],
    12: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0HHjyT6olLAE5SlR4RsD7VSrZc5seVzQXeg&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0HHjyT6olLAE5SlR4RsD7VSrZc5seVzQXeg&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0HHjyT6olLAE5SlR4RsD7VSrZc5seVzQXeg&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0HHjyT6olLAE5SlR4RsD7VSrZc5seVzQXeg&s"
    ],
  
    13: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStG1kwuRiFmEYJSgyXwnPJCqJCrOIg5kdj3A&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStG1kwuRiFmEYJSgyXwnPJCqJCrOIg5kdj3A&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStG1kwuRiFmEYJSgyXwnPJCqJCrOIg5kdj3A&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStG1kwuRiFmEYJSgyXwnPJCqJCrOIg5kdj3A&s"
    ],
    14: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLalCJ9QCkxtHNmK0nStkyAHzA3u9Vn0Se_Q&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLalCJ9QCkxtHNmK0nStkyAHzA3u9Vn0Se_Q&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLalCJ9QCkxtHNmK0nStkyAHzA3u9Vn0Se_Q&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLalCJ9QCkxtHNmK0nStkyAHzA3u9Vn0Se_Q&s"
    ],
    15: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAqkbW--JsVJ3SpRu4IP3-93CNiq_lM9wG4w&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAqkbW--JsVJ3SpRu4IP3-93CNiq_lM9wG4w&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAqkbW--JsVJ3SpRu4IP3-93CNiq_lM9wG4w&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAqkbW--JsVJ3SpRu4IP3-93CNiq_lM9wG4w&s"
    ],
    16: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSh71D2MGNIWRIUzJm3-1TzGjd0JVbH4tlGzw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSh71D2MGNIWRIUzJm3-1TzGjd0JVbH4tlGzw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSh71D2MGNIWRIUzJm3-1TzGjd0JVbH4tlGzw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSh71D2MGNIWRIUzJm3-1TzGjd0JVbH4tlGzw&s"
    ],
    17: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWwBBWblnLAaDjnCy7SH1AxJHptJQTLtACKw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWwBBWblnLAaDjnCy7SH1AxJHptJQTLtACKw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWwBBWblnLAaDjnCy7SH1AxJHptJQTLtACKw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWwBBWblnLAaDjnCy7SH1AxJHptJQTLtACKw&s"
    ],
    18: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwY6ehvmCtGuFxokpSFSkmM3GFWrqbTAx0hQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwY6ehvmCtGuFxokpSFSkmM3GFWrqbTAx0hQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwY6ehvmCtGuFxokpSFSkmM3GFWrqbTAx0hQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwY6ehvmCtGuFxokpSFSkmM3GFWrqbTAx0hQ&s"
    ],
    19: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyNi5ykQDnNHI-_oNt2PaWCVcZ-1xmbVyqQQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyNi5ykQDnNHI-_oNt2PaWCVcZ-1xmbVyqQQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyNi5ykQDnNHI-_oNt2PaWCVcZ-1xmbVyqQQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyNi5ykQDnNHI-_oNt2PaWCVcZ-1xmbVyqQQ&s"
    ],
    20: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVD9iPkLrOCWzAGYGJJErhz9kpFDRm_Cw4Mg&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVD9iPkLrOCWzAGYGJJErhz9kpFDRm_Cw4Mg&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVD9iPkLrOCWzAGYGJJErhz9kpFDRm_Cw4Mg&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVD9iPkLrOCWzAGYGJJErhz9kpFDRm_Cw4Mg&s"
    ],
    21: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgB5jfwon4GYVtIzOYUNO2a5mowub6pxpUmQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgB5jfwon4GYVtIzOYUNO2a5mowub6pxpUmQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgB5jfwon4GYVtIzOYUNO2a5mowub6pxpUmQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgB5jfwon4GYVtIzOYUNO2a5mowub6pxpUmQ&s"
    ],
    22: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwNoa4QKerlcMaji3v9x0oJud9ILQFWt1p7w&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwNoa4QKerlcMaji3v9x0oJud9ILQFWt1p7w&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwNoa4QKerlcMaji3v9x0oJud9ILQFWt1p7w&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwNoa4QKerlcMaji3v9x0oJud9ILQFWt1p7w&s"
    ],
    23: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRW8QPXeuhLw74qPdWQWLqHDUQ9ZDDSiLJDxw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRW8QPXeuhLw74qPdWQWLqHDUQ9ZDDSiLJDxw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRW8QPXeuhLw74qPdWQWLqHDUQ9ZDDSiLJDxw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRW8QPXeuhLw74qPdWQWLqHDUQ9ZDDSiLJDxw&s"
    ],
    24: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkWOqYAktfBW2leq6cMI8KGdHZVLWKFKK2Ew&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkWOqYAktfBW2leq6cMI8KGdHZVLWKFKK2Ew&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkWOqYAktfBW2leq6cMI8KGdHZVLWKFKK2Ew&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkWOqYAktfBW2leq6cMI8KGdHZVLWKFKK2Ew&s"
    ],
    25: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3AqyZT544ksHf59eaKHNXzyI_xIro40uS9A&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3AqyZT544ksHf59eaKHNXzyI_xIro40uS9A&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3AqyZT544ksHf59eaKHNXzyI_xIro40uS9A&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3AqyZT544ksHf59eaKHNXzyI_xIro40uS9A&s"
    ],
    26: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQv6-OQLzh3Znvi3Pac_omoMSHbB7Q--tkg1g&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQv6-OQLzh3Znvi3Pac_omoMSHbB7Q--tkg1g&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQv6-OQLzh3Znvi3Pac_omoMSHbB7Q--tkg1g&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQv6-OQLzh3Znvi3Pac_omoMSHbB7Q--tkg1g&s"
    ],
    27: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpBHMjtqD1S4aVIRW9AFJlBXGDDJFtgs5JaQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpBHMjtqD1S4aVIRW9AFJlBXGDDJFtgs5JaQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpBHMjtqD1S4aVIRW9AFJlBXGDDJFtgs5JaQ&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpBHMjtqD1S4aVIRW9AFJlBXGDDJFtgs5JaQ&s"
    ],
    28: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDMerg7fobsY6brAdb_QSKye8MBFXeD5nSyw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDMerg7fobsY6brAdb_QSKye8MBFXeD5nSyw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDMerg7fobsY6brAdb_QSKye8MBFXeD5nSyw&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDMerg7fobsY6brAdb_QSKye8MBFXeD5nSyw&s"
    ],
    29: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7FWUBXr5YwnWcf2QnF5EC0SHZB-JlD6v1VA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7FWUBXr5YwnWcf2QnF5EC0SHZB-JlD6v1VA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7FWUBXr5YwnWcf2QnF5EC0SHZB-JlD6v1VA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT7FWUBXr5YwnWcf2QnF5EC0SHZB-JlD6v1VA&s"
    ],
    30: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6PAsrYbQzOl_s119-TbitINq575hNx4M_7Q&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6PAsrYbQzOl_s119-TbitINq575hNx4M_7Q&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6PAsrYbQzOl_s119-TbitINq575hNx4M_7Q&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6PAsrYbQzOl_s119-TbitINq575hNx4M_7Q&s"
    ],
    31: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRohNY2nW77fNbpTvm60It_Ae_9nSC1bu9_Cg&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRohNY2nW77fNbpTvm60It_Ae_9nSC1bu9_Cg&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRohNY2nW77fNbpTvm60It_Ae_9nSC1bu9_Cg&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRohNY2nW77fNbpTvm60It_Ae_9nSC1bu9_Cg&s"
    ],
    32: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTprNwadwHQznI155FI0XakbDg9x0GrCG-TZg&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTprNwadwHQznI155FI0XakbDg9x0GrCG-TZg&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTprNwadwHQznI155FI0XakbDg9x0GrCG-TZg&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTprNwadwHQznI155FI0XakbDg9x0GrCG-TZg&s"
    ],
    33: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAubU4kgXWIfqwnwtAm-DB9agkFMumcpVbSA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAubU4kgXWIfqwnwtAm-DB9agkFMumcpVbSA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAubU4kgXWIfqwnwtAm-DB9agkFMumcpVbSA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAubU4kgXWIfqwnwtAm-DB9agkFMumcpVbSA&s"
    ],
    34: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQcztPegYgkpi_Vlafw5f-kTVovdhZEOYTsg&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQcztPegYgkpi_Vlafw5f-kTVovdhZEOYTsg&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQcztPegYgkpi_Vlafw5f-kTVovdhZEOYTsg&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQcztPegYgkpi_Vlafw5f-kTVovdhZEOYTsg&s"
    ],
    35: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXwWMK52-osxyna5KtgX7EgDJZgixC2ei7_Q&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXwWMK52-osxyna5KtgX7EgDJZgixC2ei7_Q&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXwWMK52-osxyna5KtgX7EgDJZgixC2ei7_Q&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXwWMK52-osxyna5KtgX7EgDJZgixC2ei7_Q&s"
    ],
    36: [
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR44hcuPqxL7wyjqLVpfi8p25uH5Wlfq2WzCA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR44hcuPqxL7wyjqLVpfi8p25uH5Wlfq2WzCA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR44hcuPqxL7wyjqLVpfi8p25uH5Wlfq2WzCA&s",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR44hcuPqxL7wyjqLVpfi8p25uH5Wlfq2WzCA&s"
    ]
  
  
  };
  

  const images = IMAGES_BY_ID[product.id] || [product.image];


  const priceGHS = Math.round(product.price * EXCHANGE_RATE);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-black text-slate-900 dark:text-white">
      {/* HEADER */}
      <div className="sticky top-0 z-40 bg-white dark:bg-neutral-900 border-b dark:border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-neutral-800"
          >
            <ArrowLeft />
          </button>
          <h1 className="font-black truncate">{product.name}</h1>
        </div>
      </div>

      {/* CONTENT */}
      <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* IMAGE CAROUSEL */}
        <div>
          <div className="relative rounded-2xl overflow-hidden bg-neutral-200 dark:bg-neutral-800">
            <img
              src={images[activeImage]}
              alt={product.name}
              onClick={() => setZoomOpen(true)}
              className="w-full aspect-[4/3] object-cover cursor-zoom-in"
            />

            <button
              onClick={() =>
                setActiveImage((prev) =>
                  prev === 0 ? images.length - 1 : prev - 1
                )
              }
              className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/60 p-2 rounded-full text-white"
            >
              <ChevronLeft />
            </button>

            <button
              onClick={() =>
                setActiveImage((prev) =>
                  prev === images.length - 1 ? 0 : prev + 1
                )
              }
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/60 p-2 rounded-full text-white"
            >
              <ChevronRight />
            </button>
          </div>

          {/* THUMBNAILS */}
          <div className="mt-3 grid grid-cols-4 gap-2">
            {images.map((img, i) => (
              <img
                key={i}
                src={img}
                onClick={() => setActiveImage(i)}
                className={`aspect-[4/3] object-cover rounded-lg cursor-pointer border-2 ${
                  activeImage === i
                    ? 'border-green-600'
                    : 'border-transparent'
                }`}
                alt=""
              />
            ))}
          </div>
        </div>

        {/* DETAILS */}
        <div className="space-y-5">
          <h2 className="text-3xl font-black">{product.name}</h2>

          <div>
            <p className="text-3xl font-black text-green-600">
              ${product.price.toLocaleString()}
            </p>
            <p className="text-green-500 font-bold">
              ₵{priceGHS.toLocaleString()}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <Detail label="Brand" value={product.brand} />
            <Detail label="Model" value={product.model} />
            <Detail label="Category" value={product.category} />
            <Detail label="Condition" value={product.condition} />
            <Detail label="Fuel" value={product.fuel} />
            <Detail label="Product ID" value={`#${product.id}`} />
          </div>

          {/* CONTACT */}
          <div className="pt-6 border-t dark:border-neutral-800 space-y-4">
            <h3 className="font-black text-lg">Contact Seller</h3>

            <p className="text-sm text-neutral-400">
              Phone:{' '}
              <span className="font-bold text-white">
                +233 55 123 4567
              </span>
            </p>

            <div className="flex gap-3">
              <a
                href="tel:+233551234567"
                className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-black flex items-center justify-center gap-2"
              >
                <Phone size={18} />
                Call Seller
              </a>

              <a
                href="https://wa.me/233551234567"
                target="_blank"
                rel="noreferrer"
                className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-xl font-black flex items-center justify-center gap-2"
              >
                <MessageCircle size={18} />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* IMAGE ZOOM */}
      {zoomOpen && (
        <div className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center">
          <button
            onClick={() => setZoomOpen(false)}
            className="absolute top-6 right-6 text-white"
          >
            <X size={32} />
          </button>

          <img
            src={images[activeImage]}
            alt=""
            className="max-w-[95%] max-h-[95%] object-contain"
          />
        </div>
      )}
    </div>
  );
}

function Detail({ label, value }) {
  return (
    <div className="bg-white dark:bg-neutral-900 rounded-xl p-3 border dark:border-neutral-800">
      <p className="text-xs text-neutral-400">{label}</p>
      <p className="font-bold capitalize">{value}</p>
    </div>
  );
}

export default ProductDetails;
