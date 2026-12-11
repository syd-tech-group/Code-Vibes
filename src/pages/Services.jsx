import { ArrowRight, ArrowUpRight, Code2, Smartphone, Palette, Bot, ShoppingCart, Cloud, Megaphone, Laptop, Menu, X, Sparkles, CheckCircle2, Send, Mail, Phone, MapPin, Github, Linkedin, Instagram, Globe2, Layers3, ShieldCheck, Zap, ChevronDown } from "lucide-react";
import React from "react";
import { services } from "../data/content";
import SectionHeading from "../components/SectionHeading";

export default function Services(){return <section className="services-section section-wrap" id="services"><SectionHeading eyebrow="WHAT WE DO" title="Technology for" accent="what's next." desc="Complete IT solutions to help your business create, connect and grow."/><div className="services-grid">{services.map(({title,desc,icon:Icon,tag})=><article className="service-card" key={title}><div className="service-card-top"><span>{tag}</span><div className="service-icon"><Icon size={25}/></div></div><h3>{title}</h3><p>{desc}</p><a href="#request" aria-label={`Request ${title}`}><ArrowUpRight size={18}/></a></article>)}</div></section>}
