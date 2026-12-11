import { Route } from "next";

import { Service } from "@/types";

import { socialLinks } from "./site-config";

type SubMenuItem = {
	title: string;
	href: string;
	img: string;
	alt: string;
};

export type NavLink = {
	title: string;
	href: string;
	submenu?: SubMenuItem[];
};

const SERVICES_LINKS: SubMenuItem[] = [
	{
		title: "airFreight",
		href: "/services/air-freight-tracking-dubai",
		img: "/images/air-freight.webp",
		alt: "Air freight service for time‑critical cargo—Maxline Global",
	},

	{
		title: "landFreight",
		href: "/services/land-freight-services-dubai",
		img: "/images/blogs/transport-logistics-products.jpg",
		alt: "Land freight trucking service across the GCC by Maxline Global",
	},
	{
		title: "seaFreight",
		href: "/services/international-sea-freight-services-dubai",
		img: "/images/sea-freight.webp",
		alt: "Sea freight LCL and FCL shipping solutions—Maxline Global",
	},
	{
		title: "projectCargo",
		href: "/services/project-cargo-services-dubai",
		img: "/images/transportation-types.jpg",
		alt: "Project cargo handling with heavy lift and out‑of‑gauge expertise",
	},
	{
		title: "packing",
		href: "/services/export-packing-services-dubai",
		img: "/images/packing.webp",
		alt: "Export packing and crating to protect cargo in transit",
	},
	{
		title: "warehousing",
		href: "/services/warehouse-storage-services-dubai",
		img: "/images/warehousing.webp",
		alt: "Warehousing and storage in Jebel Ali, Dubai—Maxline Global",
	},
	{
		title: "exhibitionCargo",
		href: "/services/exhibition-logistics-services-dubai",
		img: "/images/exhibition-cargo.webp",
		alt: "Exhibition and event logistics with on‑site handling and setup",
	},
	{
		title: "MovingLashing",
		href: "/services/movers-lashing",
		img: "/images/movers-nav.webp",
		alt: "Moving, securing, and lashing services for safe cargo transport",
	},
] as const;

export const NAVLINKS: NavLink[] = [
	{
		title: "home",
		href: "/",
	},
	{
		title: "company",
		href: "#",
		submenu: [
			{
				title: "aboutUs",
				href: "/company/about",
				img: "/images/about-us.webp",
				alt: "About Maxline Global — Your Trusted Logistics Partner",
			},
			{
				title: "leadershipTeam",
				href: "/company/team",
				img: "/images/meeting-1.webp",
				alt: "Meet the leadership team at Maxline Global",
			},
			{
				title: "insights",
				href: "/insights",
				img: "/images/insights.webp",
				alt: "Industry insights and news from Maxline Global",
			},
			{
				title: "careers",
				href: "/company/careers",
				img: "/images/insights.webp",
				alt: "Careers at Maxline Global",
			},
		],
	},
	{
		title: "services",
		href: "/services",
		submenu: SERVICES_LINKS,
	},
	{
		title: "trackShipment",
		href: "/track-shipment",
	},
	{
		title: "calculator",
		href: "/calculator",
	},
	{
		title: "contact",
		href: "/contact",
	},
];

export const SERVICES: Service[] = [
	{
		title: "landFreight",
		description: "Efficient and Secure Road Transportation Across the GCC.",
		href: "/services/land-freight-services-dubai" as Route,
		image: "/images/services/truck.png",
	},
	{
		title: "airFreight",
		description: "Fast and reliable air cargo for time-critical shipments.",
		href: "/services/air-freight-tracking-dubai" as Route,
		image: "/images/services/air.png",
	},
	{
		title: "seaFreight",
		description: "Cost-effective sea freight connecting major global ports.",
		href: "/services/international-sea-freight-services-dubai" as Route,
		image: "/images/services/sea.png",
	},
	{
		title: "projectCargo",
		description:
			"Specialized handling for heavy, oversized, and complex cargo.",
		href: "/services/project-cargo-services-dubai" as Route,
		image: "/images/services/project-cargo.png",
	},
	{
		title: "packaging",
		description: "Export-grade packing to protect cargo during transit.",
		href: "/services/export-packing-services-dubai" as Route,
		image: "/images/services/packing.png",
	},
	{
		title: "warehousing",
		description:
			"Secure warehousing and distribution for streamlined supply chains.",
		href: "/services/warehouse-storage-services-dubai" as Route,
		image: "/images/services/warehouse.webp",
	},
	{
		title: "exhibition",
		description:
			"End-to-end logistics for exhibitions, events, and trade shows.",
		href: "/services/exhibition-logistics-services-dubai" as Route,
		image: "/images/services/crane.png",
	},
	{
		title: "movingLashing",
		description: "Professional Relocation and Cargo Securing for Safe Transit.",
		href: "/services/movers-lashing" as Route,
		image: "/images/services/lashing.webp",
	},
] as const;

export const FAQS = [
	{
		id: "1",
		title: "What logistics services does Maxline Global offer?",
		content:
			"Maxline Global provides a full range of logistics solutions including sea, air, and land freight, customs clearance, warehousing, project cargo handling, chartering, and more — tailored to your business needs across the GCC and beyond.",
	},
	{
		id: "2",
		title: "Which regions or countries does Maxline Global serve?",
		content:
			"We operate globally with a strong presence across the GCC countries, Asia, Europe, Africa, and the Americas. Our network enables seamless international trade and efficient cargo movement across all major trade lanes.",
	},
	{
		id: "3",
		title: "Do you handle dangerous or hazardous cargo?",
		content:
			"Yes. Maxline Global is certified and experienced in handling hazardous and non-hazardous materials, including chemicals and reefer (temperature-controlled) cargo. Our team follows strict safety standards and international regulations.",
	},
	{
		id: "4",
		title: "Can you manage oversized or project cargo?",
		content:
			"Absolutely. We offer project logistics solutions including heavy lift transport, Ro/Ro services, aircraft/ship chartering, and military or government shipment handling. We also provide port supervision and route planning for complex cargo.",
	},
	{
		id: "5",
		title: "Do you provide warehousing and distribution services?",
		content:
			"Yes. We operate modern warehousing facilities in and around Jebel Ali Free Zone (JAFZA) with services like palletizing, shrink wrapping, labeling, and web-based inventory management. We also offer local and international distribution services.",
	},
	{
		id: "6",
		title: "How can I track my shipment?",
		content:
			"We provide an easy-to-use Track & Trace system for real-time shipment updates. Clients can log in to our portal to view current location, estimated delivery time, and shipment history.",
	},
	{
		id: "7",
		title: "Do you provide door-to-door logistics services?",
		content:
			"Yes. We offer door-to-door, door-to-port, and port-to-door services for both LCL (Less than Container Load) and FCL (Full Container Load) shipments. This includes document handling, customs clearance, and final delivery.",
	},
	{
		id: "8",
		title: "How do I get a quote for freight services?",
		content:
			"Our team is available Monday to Friday, from 9:00 AM to 6:00 PM (UAE time). We are closed on weekends and public holidays. For urgent shipments, we can make special arrangements.",
	},
	{
		id: "9",
		title: "What are your business hours?",
		content:
			"Our team is available Monday to Friday, from 9:00 AM to 6:00 PM (UAE time). We are closed on weekends and public holidays. For urgent shipments, we can make special arrangements.",
	},
	{
		id: "10",
		title: "Why should I choose Maxline Global as my logistics partner?",
		content:
			"Maxline Global combines deep industry experience, a global network, and advanced logistics technology to offer flexible, scalable, and cost-effective supply chain solutions. We prioritize customer satisfaction, accuracy, and on-time delivery for every shipment.",
	},
	{
		id: "11",
		title: "What types of cargo does Maxline Global handle?",
		content:
			"Maxline Global handles a wide range of cargo, including general freight, hazardous and non-hazardous goods, temperature-sensitive shipments, oversized project cargo, and time-critical deliveries by land, sea, and air.",
	},
	{
		id: "12",
		title: "Do you provide customs clearance services?",
		content:
			"Yes, we offer comprehensive customs brokerage services for import, export, and transshipment across sea and air freight. Our team ensures compliance and smooth clearance through all major ports.",
	},
];

export const FOOTER_LINKS = [
	{
		header: "general",
		links: [
			{ title: "home", href: "/" },
			{ title: "about", href: "/company/about" },
			{ title: "team", href: "/company/team" },
			{ title: "insights", href: "/insights" },
			{ title: "contact", href: "/contact" },
		],
	},
	{
		header: "services",
		links: SERVICES_LINKS,
	},
	{
		header: "support",
		links: [
			{ title: "trackShipment", href: "/track-shipment" },
			{ title: "getQuoteShort", href: "/quote" },
			{ title: "technicalSupport", href: "/contact" },
		],
	},
	{
		header: "social",
		links: socialLinks,
	},
];

export const CAROUSEL_IMAGES = [
	"/images/carousel/logistics-means-transport-together-with-technological-futuristic-holograms copy.jpg",
	"/images/carousel/scene-with-photorealistic-logistics-operations-proceedings.jpg",
	"/images/carousel/technological-futuristic-holograms-logistics-means-transport.jpg",
	"/images/carousel/transport-logistics-products.jpg",
];

export const PRINCIPLES = [
	{
		head: "Vision",
		title: "Leading with Vision, Moving with Purpose.",
		description:
			"Our vision is to be the foremost leader in the freight forwarding industry, renowned for our innovative, sustainable, and customer-centric logistics solutions that redefine industry standards.",
	},
	{
		head: "Mission",
		title: "Driven by Purpose. Defined by Progress.",
		description:
			"Our mission is to deliver unparalleled excellence in freight forwarding by providing innovative, sustainable, and customer-focused solutions. We strive to exceed expectations, create lasting value for our clients, and drive progress in the logistics sector.",
	},
	{
		head: "Fast Service",
		title: "Logistics at the Speed of Business.",
		description:
			"We are committed to providing fast and reliable logistics services, ensuring the timely and efficient delivery of your goods. Our focus is on meeting and exceeding your expectations, helping your business thrive in today's fast-paced market. Experience the speed and efficiency of our logistics solutions.",
	},
	{
		head: "100% Accuracy",
		title: "Delivering Accuracy, Every Time.",
		description:
			"We guarantee 100% accuracy in every shipment through meticulous planning, streamlined processes, and efficient communication. Leveraging advanced technologies like real-time tracking and automation, we ensure precision and reliability, giving you peace of mind with every delivery. Trust us for accurate and dependable logistics solutions.",
	},
];

export const HEAD_LOCATION = [
	{
		title: "Head Office (UAE)",
		address: "MO 0753, Jafza North  Dubai - United Arab Emirates",
		phone: "+971 4 282 2022",
		mobile: "+971 4 282 2022",
		email: "reception@maxlineglobal.com",
		link: "https://maps.app.goo.gl/c1RSTpvWAZ15ygXB8",
		image: "/images/head-office-uae.webp",
	},
	{
		title: "Maxline LLC - Ras Al Khor",
		address: "6a Street, Ras Al Khor Industrial 2, Dubai, UAE",
		phone: "+971 4 282 2022 EXT 201",
		mobile: "+971 4 282 2022",
		email: "reception@maxlineglobal.com",
		link: "https://maps.app.goo.gl/ykDrLpasCmGDcbZn6",
		image: "/images/about-us.webp",
	},
];

export const LOCATIONS = [
	{
		title: "India Operations Office",
		address:
			"Max Line Global Vaahika Limited, F 602, Rashmi Residency, New Link Road,  Nalasopara East, Palghar, Mumbai, Maharashtra, India. 401 209. Land Mark – Above Punjab National Bank.",
		phone: "+91 9322303214",
		mobile: "+91 8421811174",
		email: "mgmt@maxlineglobal.com",
		link: "https://maps.app.goo.gl/NKv7BZdvjXhfWujx5",
		image: "/images/mumbai.jpg",
		slug: "india",
	},
	{
		title: "Maxline Oman",
		address:
			"Unit No 24, 2nd floor Building 537, Way No 5016,  Ghala Heights Azaibaa South, Muscat, Sultanate Of Oman",
		phone: "+971 4 282 2022 EXT 401",
		mobile: "+971 4 282 2022",
		email: "reception@maxlineglobal.com",
		link: "https://maps.app.goo.gl/7jJzQmP4dTtzdnwo7",
		image: "/images/oman.webp",
	},
	{
		title: "Maxline Bahrain",
		address:
			"Office No 58, Building 2568, Road/Street 4450, Block 744, Al Ramli, Kingdom of Bahrain",
		phone: "+971 4 282 2022 EXT 702",
		mobile: "+971 4 282 2022",
		email: "reception@maxlineglobal.com",
		link: "https://maps.app.goo.gl/MC9ytBbkqutWaX756",
		image: "/images/bahrain.webp",
	},
	{
		title: "Maxline Qatar",
		address: "Door 33 1st floor Mamoura plaza  Abuhamour, Doha, Qatar",
		phone: "+971 4 282 2022 EXT 601",
		mobile: "+971 4 282 2022",
		email: "reception@maxlineglobal.com",
		link: "",
		image: "/images/qatar.webp",
	},
	{
		title: "Maxline KSA",
		address:
			"Shiny Gulf, Abu ishaq Al Rifay street, Khalidiya Al Janubiyyah, Port Road, Saudi Arabia",
		phone: "+971 4 282 2022 EXT 801",
		mobile: "+971 4 282 2022",
		email: "reception@maxlineglobal.com",
		link: "",
		image: "/images/ksa.webp",
	},
	{
		title: "Maxline China - Office",
		address:
			"Unit 409, Block A1, Jinrong Avenue, Ningxi Street, Zengcheng District, Guangzhou City, Guangdong Province",
		phone: "+86 (20) 3223 8034",
		mobile: "+86 1904289 2737",
		email: "reception@maxlineglobal.com",
		link: "https://www.google.com/maps/search/?api=1&query=Unit+409%2C+Block+A1%2C+Jinrong+Avenue%2C+Ningxi+Street%2C+Zengcheng+District%2C+Guangzhou+City%2C+Guangdong+Province",
		image: "/images/china-office.webp",
	},
	{
		title: "Maxline China - Warehouse",
		address:
			"Units 119–123, Building 6, Zhongke Smart Industry Park, 25 Shangnan Road, Dayuan Subdistrict, Baiyun District, Guangzhou, Guangdong Province",
		phone: "+86 (20) 3223 8034",
		mobile: "+86 1904289 2737",
		email: "reception@maxlineglobal.com",
		link: "https://www.google.com/maps/search/?api=1&query=Units+119-123%2C+Building+6%2C+Zhongke+Smart+Industry+Park%2C+25+Shangnan+Road%2C+Dayuan+Subdistrict%2C+Baiyun+District%2C+Guangzhou%2C+Guangdong+Province",
		image: "/images/china-warehouse.webp",
	},
];

export type FooterKey =
	| "home"
	| "general"
	| "about"
	| "team"
	| "insights"
	| "contact"
	| "services"
	| "support"
	| "trackShipment"
	| "getQuoteShort"
	| "technicalSupport"
	| "social"
	| "linkedin"
	| "instagram"
	| "facebook"
	| "x";

export const TEAMS = [
	{
		nameKey: "AjithKumar",
		designationKey: "ChairmanAndMD",
		link: "https://www.linkedin.com/in/ajith-kumar-7a4977345/",
		image: "/images/teams/ajith-kumar.webp",
	},
	{
		nameKey: "PadmaAjith",
		designationKey: "Director",
		image: "/images/teams/padma.webp",
	},
	{
		nameKey: "SajiThomas",
		designationKey: "CFO",
		link: "https://www.linkedin.com/in/saji-thomas-48559ba1/",
		image: "/images/teams/saji.webp",
	},
	// {
	// 	nameKey: "PrakashMadhavan",
	// 	designationKey: "GeneralManager",
	// 	image: "/images/teams/prakash.webp",
	// },
];
