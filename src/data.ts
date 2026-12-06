export const company = {
  name: "KJ Engineers",
  founder: "Kalambayi Jonathan Tshena",
  established: "2022",
  registration: "K2022881264",
  location: "Pretoria, South Africa",
  email: "Jtshena@gmail.com",
  phone: "+27 (78) 926-2189",
  phoneLink: "+27789262189",
  whatsapp: "https://wa.me/27789262189"
};

export const services = [
  { id: "01", title: "Grid-Tie Solar Systems", intro: "Commercial and industrial photovoltaic systems engineered around site demand, network conditions and operating objectives.", image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=85", capabilities: ["Commercial and industrial PV design", "Array configuration and string sizing", "MPPT allocation and inverter selection", "Grid integration and embedded generation", "Energy-yield and performance analysis", "Municipal SSEG application support"], benefits: ["Reduced daytime electricity costs", "Improved energy efficiency", "Optimised return on investment", "Scalable system architecture"] },
  { id: "02", title: "PV Hybrid Solutions", intro: "Integrated solar PV, battery storage and utility supply designed to improve energy resilience and operational flexibility.", image: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?auto=format&fit=crop&w=1200&q=85", capabilities: ["Hybrid inverter integration", "Battery Energy Storage Systems (BESS)", "Energy Management Systems (EMS)", "Automatic source transfer and load prioritisation", "Peak shaving and load shifting", "Backup-power architecture"], benefits: ["Improved energy security", "Reduced grid dependency", "Backup during outages", "Intelligent scheduling and demand management"] },
  { id: "03", title: "Battery Energy Storage Systems", intro: "Battery storage solutions for renewable integration, energy management and grid-support applications.", image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1200&q=85", capabilities: ["BESS sizing and configuration", "Power Conversion System (PCS) integration", "AC- and DC-coupled architectures", "Grid-forming and grid-following applications", "Charge and discharge strategies", "BESS control philosophy, EMS and PLC integration"] },
  { id: "04", title: "Electrical Engineering & Power Systems", intro: "Electrical design and technical engineering for commercial, industrial and utility-scale infrastructure.", image: "https://images.unsplash.com/photo-1473341304170-971be0f4d0b2?auto=format&fit=crop&w=1200&q=85", capabilities: ["Electrical-system design and Single Line Diagrams (SLDs)", "Load-flow and short-circuit calculations", "Protection coordination", "Cable sizing and voltage-drop calculations", "Transformer selection and specifications", "Electrical equipment specifications"] },
  { id: "05", title: "Grid Integration & Power Quality", intro: "Technical assessment and integration of distributed energy resources with existing electrical networks.", image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1200&q=85", capabilities: ["Grid-integration studies", "Embedded-generation compliance", "SSEG application documentation", "Grid-synchronisation studies", "Generator integration", "Power-quality assessments and operating strategies"] },
  { id: "06", title: "Generator & Control Systems", intro: "Generator integration and control strategies for dependable generation and hybrid power infrastructure.", image: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=85", capabilities: ["Generator synchronisation", "Automatic Transfer Switch (ATS) integration", "PLC-based controls", "Generator and BESS integration", "Frequency and voltage control", "Switching philosophies and protection coordination"] }
];

export const values = [
  { title: "Engineering excellence", text: "Technically sound solutions shaped by precision, research and engineering discipline." },
  { title: "Innovation", text: "Modern technology and intelligent engineering methodologies for complex power challenges." },
  { title: "Reliability", text: "Dependable electrical infrastructure designed with long-term performance in mind." }
];

export const processSteps = [
  { no: "01", title: "Data collection & site assessment", text: "Build a clear picture of the facility, its demand profile and existing electrical infrastructure.", points: ["Collect electrical-load and historical consumption data", "Identify peak demand and review utility tariffs", "Inspect the site and evaluate existing infrastructure", "Review utility supply conditions"], deliverable: "Detailed engineering assessment and project-requirements document" },
  { no: "02", title: "Engineering design & system optimisation", text: "Translate site requirements into a coordinated, technically substantiated design.", points: ["Size PV and battery systems", "Select inverters, PCS and transformers", "Complete cable sizing and protection coordination", "Model the electrical system and develop SLDs", "Assess grid integration and equipment specifications"], deliverable: "Comprehensive engineering design package and technical specifications" },
  { no: "03", title: "Implementation, testing & handover", text: "Support implementation and verification through commissioning and technical handover.", points: ["Provide technical implementation support", "Integrate equipment and inspect electrical systems", "Verify protection and control functions", "Support commissioning and compliance documentation", "Prepare handover materials and operator guidance"], deliverable: "Documented, tested and operational installation, subject to required approvals and certification" }
];

export const projectCategories = ["All", "Commercial Solar PV", "Industrial Solar PV", "Battery Energy Storage Systems", "Electrical Infrastructure", "Grid Integration", "Generator Integration", "Substations and Distribution", "Renewable Energy Infrastructure"];
export const projects = projectCategories.slice(1).map((category, i) => ({
  id: i + 1, category, title: category, image: [
    "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1473341304170-971be0f4d0b2?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1473341304170-971be0f4d0b2?auto=format&fit=crop&w=900&q=80"
  ][i]
}));
export const routes = [
  { path: "/", label: "Home", title: "KJ Engineers | Power Systems & Electrical Engineering", description: "Electrical engineering, grid integration and energy infrastructure solutions in South Africa." },
  { path: "/about", label: "About", title: "About KJ Engineers | Engineering with Purpose", description: "Learn about KJ Engineers, its engineering foundations, values and approach." },
  { path: "/services", label: "Services", title: "Engineering Services | KJ Engineers", description: "Solar PV, hybrid power, BESS, electrical engineering, grid integration and generator controls." },
  { path: "/process", label: "Process", title: "Our Engineering Process | KJ Engineers", description: "A structured, three-phase engineering process from assessment to handover." },
  { path: "/projects", label: "Projects", title: "Project Portfolio | KJ Engineers", description: "Explore KJ Engineers' portfolio categories. Project examples are illustrative placeholders." },
  { path: "/contact", label: "Contact", title: "Contact KJ Engineers | Start a Project Conversation", description: "Contact KJ Engineers in Pretoria, South Africa, to discuss an engineering project." }
];