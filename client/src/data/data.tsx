import React from "react";
import { ShieldCheck, MapPin, Handshake, Landmark, Headset } from "lucide-react";
import houseImage from "../assets/house.png";
import galleryImage1 from "../assets/galleryImage1.png";
import galleryImage2 from "../assets/galleryImage2.png";
import galleryImage3 from "../assets/galleryImage3.png";
import galleryImage4 from "../assets/galleryImage4.png";

export interface WhyChooseUsItem {
    icon: React.ReactNode;
    title: string;
    description: string;
    image: string;
}

export const whyChooseUsData: WhyChooseUsItem[] = [
    {
        icon: <ShieldCheck className="size-5 text-zinc-600" />,
        title: "Verified Property Listings",
        description: "Access a curated database of verified, high-quality properties, ensuring transparency and security in every transaction.",
        image: houseImage
    },
    {
        icon: <MapPin className="size-5 text-zinc-600" />,
        title: "Expert Local Market Insights",
        description: "Make informed decisions with the help of our experienced agents who provide detailed analysis and neighborhood trends.",
        image: galleryImage1
    },
    {
        icon: <Handshake className="size-5 text-zinc-600" />,
        title: "Seamless Buying & Selling Process",
        description: "We guide you through every stage of your real estate transaction, from initial listing or search to final closing.",
        image: galleryImage2
    },
    {
        icon: <Landmark className="size-5 text-zinc-600" />,
        title: "Mortgage & Financing Support",
        description: "Find competitive financing options and custom mortgage structures through our network of trusted lending partners.",
        image: galleryImage3
    },
    {
        icon: <Headset className="size-5 text-zinc-600" />,
        title: "Dedicated Client Service",
        description: "Our team is available round-the-clock to address your questions and deliver personalized, professional support.",
        image: galleryImage4
    }
];

export interface TestimonialItem {
    name: string;
    location: string;
    avatar: string;
    text: string;
}

export const testimonialsCol1: TestimonialItem[] = [
    {
        name: "Michael Anderson",
        location: "Austin, Texas",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=120&h=120&q=80",
        text: "The entire buying process was seamless. We found our dream home faster than expected."
    },
    {
        name: "Sarah Thompson",
        location: "Miami, Florida",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?fit=crop&w=120&h=120&q=80",
        text: "Professional, responsive, and incredibly knowledgeable. They helped us secure the perfect waterfront property."
    },
    {
        name: "Emma Rodriguez",
        location: "Barcelona, Spain",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?fit=crop&w=120&h=120&q=80",
        text: "From property tours to closing, everything was handled professionally. I couldn't have asked for experience."
    }
];

export const testimonialsCol2: TestimonialItem[] = [
    {
        name: "David Wilson",
        location: "Chicago, Illinois",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?fit=crop&w=120&h=120&q=80",
        text: "Their local market expertise made all the difference. We sold our home above asking price within days."
    },
    {
        name: "Daniel Kim",
        location: "Seoul, South Korea",
        avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?fit=crop&w=120&h=120&q=80",
        text: "From property tours to closing, everything was handled professionally. I couldn't have asked for experience."
    },
    {
        name: "James Parker",
        location: "Denver, Colorado",
        avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?fit=crop&w=120&h=120&q=80",
        text: "As a first-time homebuyer, I felt supported throughout the entire journey. Highly recommended."
    }
];

export interface ServiceItem {
    id: number;
    title: string;
    description: string;
    iconName: string;
}

export const servicesData: ServiceItem[] = [
    {
        id: 1,
        title: "Property Management",
        description: "Comprehensive management services ensuring your real estate investments yield maximum returns without the day-to-day hassle.",
        iconName: "Building"
    },
    {
        id: 2,
        title: "Property Valuation",
        description: "Accurate, data-driven property appraisals to help you understand market value before you buy or sell.",
        iconName: "TrendingUp"
    },
    {
        id: 3,
        title: "Legal Consultation",
        description: "Expert legal guidance throughout the buying or selling process to ensure compliance and peace of mind.",
        iconName: "Scale"
    },
    {
        id: 4,
        title: "Investment Strategy",
        description: "Tailored investment plans to help you build and diversify a robust real estate portfolio.",
        iconName: "Briefcase"
    }
];

export interface PortfolioItem {
    id: number;
    title: string;
    location: string;
    image: string;
    price: string;
    type: string;
    description: string;
    images: string[];
    beds: number;
    baths: number;
    sqft: string;
    year: string;
    mapUrl: string;
}

export const portfolioData: PortfolioItem[] = [
    {
        id: 1,
        title: "Modern Glass Villa",
        location: "Beverly Hills, CA",
        image: galleryImage1,
        price: "$4,500,000",
        type: "Sale",
        description: "Experience unparalleled luxury in this modern glass villa. Featuring floor-to-ceiling windows, an infinity pool, and panoramic city views, this property is a masterpiece of contemporary design.",
        images: [galleryImage1, galleryImage2, galleryImage3],
        beds: 5,
        baths: 6,
        sqft: "6,500",
        year: "2023",
        mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3303.7383777592476!2d-118.40645602353347!3d34.07622837314777!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2bc04d6d147ab%3A0xd6c7c379fd081ed1!2sBeverly%20Hills%2C%20CA!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
    },
    {
        id: 2,
        title: "Minimalist City Apartment",
        location: "Manhattan, NY",
        image: galleryImage2,
        price: "$2,100,000",
        type: "Sale",
        description: "A stunning minimalist apartment in the heart of Manhattan. Boasting open-plan living, premium finishes, and breathtaking skyline views, perfect for urban living.",
        images: [galleryImage2, galleryImage4, galleryImage1],
        beds: 2,
        baths: 2,
        sqft: "1,800",
        year: "2021",
        mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1422937950147!2d-73.98731968459391!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
    },
    {
        id: 3,
        title: "Luxury Lakehouse",
        location: "Lake Tahoe, NV",
        image: galleryImage3,
        price: "$3,200,000",
        type: "Sale",
        description: "Escape to this exquisite lakehouse offering direct water access, a private dock, and spacious outdoor entertainment areas surrounded by nature.",
        images: [galleryImage3, galleryImage1, galleryImage4],
        beds: 4,
        baths: 3.5,
        sqft: "4,200",
        year: "2019",
        mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3119.5376595856417!2d-120.03235078427909!3d39.096849979539!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x809978a162598379%3A0xc3f17d3d2db8df18!2sLake%20Tahoe!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
    },
    {
        id: 4,
        title: "Contemporary Penthouse",
        location: "Miami Beach, FL",
        image: galleryImage4,
        price: "$5,800,000",
        type: "Sale",
        description: "An ultra-luxurious contemporary penthouse with wrap-around terraces, a private rooftop pool, and unobstructed ocean views in Miami Beach.",
        images: [galleryImage4, galleryImage2, galleryImage3],
        beds: 3,
        baths: 4,
        sqft: "3,800",
        year: "2024",
        mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28731.81559868669!2d-80.15577626941549!3d25.81031464319523!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d9a6172bfedbf3%3A0x6e25cbb4a53ed03c!2sMiami%20Beach%2C%20FL!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
    }
];
