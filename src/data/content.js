import {
  Code2,
  Smartphone,
  Palette,
  Bot,
  ShoppingCart,
  Laptop,
  Megaphone,
  Cloud,
  Globe2,
  Layers3,
} from "lucide-react";

export const services = [
  { title: "Web Development", desc: "Fast, responsive websites and web applications tailored to your business goals.", icon: Code2, tag: "01 / WEB" },
  { title: "Mobile App Development", desc: "Intuitive Android and iOS experiences that keep your customers connected.", icon: Smartphone, tag: "02 / MOBILE" },
  { title: "UI/UX Design", desc: "Thoughtful, user-friendly interfaces that make every interaction feel effortless.", icon: Palette, tag: "03 / DESIGN" },
  { title: "AI Development", desc: "Practical AI-powered tools and automation to make your business smarter.", icon: Bot, tag: "04 / AI" },
  { title: "E-commerce Development", desc: "Secure online stores designed to turn visitors into loyal customers.", icon: ShoppingCart, tag: "05 / COMMERCE" },
  { title: "Software Development", desc: "Custom software that streamlines workflows and solves real business problems.", icon: Laptop, tag: "06 / SOFTWARE" },
  { title: "Digital Marketing", desc: "Digital campaigns and strategy that help your brand reach the right audience.", icon: Megaphone, tag: "07 / GROWTH" },
  { title: "Cloud Solutions", desc: "Reliable cloud infrastructure, integrations and deployment support.", icon: Cloud, tag: "08 / CLOUD" },
];

export const projects = [
  { name: "Nova Commerce", type: "E-commerce Platform", cls: "project-art project-art-commerce", icon: ShoppingCart, label: "COMMERCE" },
  { name: "Orbit Finance", type: "Fintech Web Application", cls: "project-art project-art-finance", icon: Globe2, label: "FINTECH" },
  { name: "Pixel Studio", type: "Creative Portfolio Website", cls: "project-art project-art-studio", icon: Palette, label: "CREATIVE" },
  { name: "Nexus AI", type: "AI-powered Business Tool", cls: "project-art project-art-ai", icon: Layers3, label: "ARTIFICIAL INTELLIGENCE" },
];

export const budgetOptions = [
  "Under ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1,00,000 – ₹3,00,000",
  "₹3,00,000+",
  "Need consultation",
];
