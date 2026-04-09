import { Wifi, Smartphone, Cpu, ShoppingCart, ShieldCheck, Zap, HeartHandshake, Settings } from 'lucide-react';

export const businessInfo = {
  name: "AXSIL Tech Services",
  tagline: "Your local partner for Piso WiFi, Gadget Repairs, and Vending Solutions",
  phone: "+63 912 345 6789",
  email: "hello@axsiltech.com",
  facebook: "facebook.com/axsiltech",
  address: "Visit us at: 123 Tech Street, Digital City",
  aboutMe: "Hi! I'm the owner of AXSIL Tech. I started this small business because I love fixing things and helping my neighbors with their tech problems. I'm just starting out, but I'm dedicated to providing the best service at prices you can actually afford. Whether you need a phone fixed or want to start your own Piso WiFi business, I'm here to help you get it done right!",
};

export const services = [
  {
    id: "piso-wifi",
    title: "Piso WiFi Setup",
    description: "I'll help you set up a Piso WiFi business from scratch. Stable connection and easy to use.",
    icon: Wifi,
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "phone-repair",
    title: "Phone Repair",
    description: "Broken screen? Battery dying? I fix all kinds of phones quickly and carefully.",
    icon: Smartphone,
    image: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "gadget-repair",
    title: "Gadget Fixes",
    description: "Laptops, tablets, and other electronics. If it's broken, I'll try my best to fix it!",
    icon: Cpu,
    image: "https://images.unsplash.com/photo-1597733336794-12d05021d510?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "vending-machine",
    title: "Vending Machines",
    description: "Want to install a vending machine? I provide full installation and setup services.",
    icon: ShoppingCart,
    image: "https://images.unsplash.com/photo-1585341840941-98553e474d84?auto=format&fit=crop&q=80&w=800",
  },
];

export const newOfferings = [
  {
    id: "solar-setup",
    title: "Solar Panel Setup",
    description: "Coming Soon: Affordable solar energy solutions for small homes and businesses.",
    status: "New",
    icon: Zap,
  },
  {
    id: "cctv-install",
    title: "CCTV Installation",
    description: "Secure your premises with our professional security camera installation services.",
    status: "Popular",
    icon: ShieldCheck,
  },
];

export const whyChooseMe = [
  {
    title: "Affordable Service",
    description: "Competitive pricing that fits your budget without compromising on quality.",
    icon: HeartHandshake,
  },
  {
    title: "Reliable & Fast",
    description: "We value your time. Most repairs and installations are completed within the same day.",
    icon: Zap,
  },
  {
    title: "Quality Work",
    description: "We use high-quality parts and follow industry standards for every project.",
    icon: ShieldCheck,
  },
  {
    title: "Expert Support",
    description: "Friendly technical assistance even after the service is completed.",
    icon: Settings,
  },
];

export const testimonials = [
  {
    name: "Juan Dela Cruz",
    role: "Local Business Owner",
    content: "AXSIL Tech installed my Piso WiFi system, and it's been running smoothly for months. Highly recommended!",
  },
  {
    name: "Maria Santos",
    role: "Student",
    content: "My phone screen was shattered, and they fixed it in less than an hour. Great service and very affordable.",
  },
];

export const faqs = [
  {
    question: "How long does a typical phone repair take?",
    answer: "Most common repairs like screen or battery replacements take about 30-60 minutes.",
  },
  {
    question: "Do you provide a warranty for your services?",
    answer: "Yes, we provide a standard warranty on all our repairs and installations for your peace of mind.",
  },
  {
    question: "Can you install Piso WiFi in remote areas?",
    answer: "We can assess your location and provide the best possible solution based on available network coverage.",
  },
];

export const gallery = [
  { url: "https://images.unsplash.com/photo-1551703599-6b3e8379aa8c?auto=format&fit=crop&q=80&w=800", title: "WiFi Setup" },
  { url: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800", title: "Repair Bench" },
  { url: "https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?auto=format&fit=crop&q=80&w=800", title: "Vending Solution" },
  { url: "https://images.unsplash.com/photo-1588508065123-287b28e013da?auto=format&fit=crop&q=80&w=800", title: "Gadget Fix" },
];
