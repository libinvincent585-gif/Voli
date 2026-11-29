export interface Agent {
  id: number;
  name: string;
  department: string;
  role: string;
  color: string;
  icon: string;
}

export const ALL_80_AGENTS: Agent[] = [
  // Dept 1: Invention, Science & R&D (1-15)
  { id: 1, name: "Dr. Alistair Vance", department: "Invention & R&D", role: "Chief Inventor & Futurist", color: "from-blue-500 to-indigo-600", icon: "Cpu" },
  { id: 2, name: "Dr. Nadia Quantum", department: "Invention & R&D", role: "Physics & Thermodynamics Expert", color: "from-cyan-500 to-blue-600", icon: "Zap" },
  { id: 3, name: "Dr. Rowan Catalyst", department: "Invention & R&D", role: "Chemistry & Natural Formula Scientist", color: "from-emerald-500 to-teal-700", icon: "Beaker" },
  { id: 4, name: "Elena Weave", department: "Invention & R&D", role: "Material Science & Textile Engineer", color: "from-violet-500 to-purple-700", icon: "Layers" },
  { id: 5, name: "Toby Tinker", department: "Invention & R&D", role: "Electronics & Hardware Tinkerer", color: "from-amber-500 to-orange-600", icon: "Cpu" },
  { id: 6, name: "Gideon Gear", department: "Invention & R&D", role: "Mechanical Prototype Builder", color: "from-slate-600 to-zinc-800", icon: "Wrench" },
  { id: 7, name: "Dr. Silas Novel", department: "Invention & R&D", role: "Novelty & Patent Researcher", color: "from-indigo-500 to-blue-800", icon: "FileText" },
  { id: 8, name: "Maya Reverse", department: "Invention & R&D", role: "Reverse-Engineering Specialist", color: "from-rose-500 to-pink-700", icon: "RefreshCw" },
  { id: 9, name: "Dr. Brenda Safe", department: "Invention & R&D", role: "Safety & Toxicity Auditor", color: "from-red-600 to-rose-900", icon: "ShieldAlert" },
  { id: 10, name: "Rusty Garage", department: "Invention & R&D", role: "Low-Cost DIY Lab Specialist", color: "from-yellow-600 to-amber-800", icon: "Hammer" },
  { id: 11, name: "Bio Flora", department: "Invention & R&D", role: "Bio-Mimicry Innovator", color: "from-green-500 to-emerald-800", icon: "Leaf" },
  { id: 12, name: "Thermo Kelvin", department: "Invention & R&D", role: "Energy, Cooling & Heating Specialist", color: "from-sky-500 to-blue-700", icon: "Flame" },
  { id: 13, name: "Ergo Posture", department: "Invention & R&D", role: "Ergonomics & Human Factor Designer", color: "from-teal-500 to-cyan-700", icon: "UserCheck" },
  { id: 14, name: "Titan Stress", department: "Invention & R&D", role: "Durability & Stress Tester", color: "from-purple-600 to-indigo-900", icon: "Activity" },
  { id: 15, name: "Synth Prime", department: "Invention & R&D", role: "R&D Synthesizer & Concept Integrator", color: "from-blue-700 to-violet-900", icon: "Sparkles" },

  // Dept 2: Manufacturing, Sourcing & Cost (16-25)
  { id: 16, name: "Suresh Source", department: "Manufacturing & Sourcing", role: "Local Raw Material Sourcer", color: "from-amber-600 to-yellow-800", icon: "Package" },
  { id: 17, name: "Penny Budget", department: "Manufacturing & Sourcing", role: "Low-Budget Production Planner", color: "from-emerald-600 to-green-900", icon: "DollarSign" },
  { id: 18, name: "Seal Pack", department: "Manufacturing & Sourcing", role: "Packaging & Sealing Expert", color: "from-teal-600 to-cyan-900", icon: "Box" },
  { id: 19, name: "Inspector Craig", department: "Manufacturing & Sourcing", role: "Quality Control Inspector", color: "from-blue-600 to-indigo-800", icon: "CheckCircle" },
  { id: 20, name: "Val Margin", department: "Manufacturing & Sourcing", role: "Unit-Cost & Pricing Analyst", color: "from-green-500 to-emerald-700", icon: "TrendingUp" },
  { id: 21, name: "Logistics Lee", department: "Manufacturing & Sourcing", role: "Supply Chain Optimizer", color: "from-indigo-600 to-blue-900", icon: "Truck" },
  { id: 22, name: "Toolsmith Dan", department: "Manufacturing & Sourcing", role: "Workshop Tool Advisor", color: "from-slate-500 to-zinc-700", icon: "Tool" },
  { id: 23, name: "Scaleup Sam", department: "Manufacturing & Sourcing", role: "Scalable Production Strategist", color: "from-violet-600 to-purple-900", icon: "BarChart" },
  { id: 24, name: "Eco Green", department: "Manufacturing & Sourcing", role: "Waste & Sustainability Reviewer", color: "from-emerald-500 to-teal-800", icon: "Recycle" },
  { id: 25, name: "Trial Tess", department: "Manufacturing & Sourcing", role: "Field-Trial Coordinator", color: "from-orange-500 to-amber-700", icon: "MapPin" },

  // Dept 3: Tech, Web & App Builders (26-40)
  { id: 26, name: "Aria Vance", department: "Tech & Web Builders", role: "System Architect", color: "from-blue-500 to-indigo-600", icon: "Cpu" },
  { id: 27, name: "Liam Chen", department: "Tech & Web Builders", role: "UI/UX & Interaction Designer", color: "from-cyan-500 to-blue-600", icon: "Palette" },
  { id: 28, name: "Maya Patel", department: "Tech & Web Builders", role: "HTML & Tailwind CSS Specialist", color: "from-sky-500 to-indigo-500", icon: "Code" },
  { id: 29, name: "Devon Reed", department: "Tech & Web Builders", role: "Senior JavaScript/React Developer", color: "from-blue-600 to-violet-600", icon: "Terminal" },
  { id: 30, name: "Zoe Alvarez", department: "Tech & Web Builders", role: "Responsive Layout Specialist", color: "from-teal-500 to-cyan-600", icon: "Smartphone" },
  { id: 31, name: "Marcus Thorne", department: "Tech & Web Builders", role: "API & Integration Engineer", color: "from-indigo-500 to-purple-600", icon: "Network" },
  { id: 32, name: "Elena Rostova", department: "Tech & Web Builders", role: "GitHub & Deployment Specialist", color: "from-slate-600 to-zinc-800", icon: "GitBranch" },
  { id: 33, name: "Kaito Tanaka", department: "Tech & Web Builders", role: "Database & Firebase Designer", color: "from-blue-700 to-slate-800", icon: "Database" },
  { id: 34, name: "Siddharth Roy", department: "Tech & Web Builders", role: "Security Auditor", color: "from-red-500 to-rose-700", icon: "ShieldCheck" },
  { id: 35, name: "Chloe Dupont", department: "Tech & Web Builders", role: "Bug & Edge-Case Hunter", color: "from-amber-500 to-orange-600", icon: "Bug" },
  { id: 36, name: "Orion Vance", department: "Tech & Web Builders", role: "Performance Optimizer", color: "from-emerald-500 to-teal-700", icon: "Zap" },
  { id: 37, name: "Hannah Abbott", department: "Tech & Web Builders", role: "Accessibility Tester", color: "from-purple-500 to-indigo-700", icon: "Eye" },
  { id: 38, name: "Cyrus Review", department: "Tech & Web Builders", role: "Code Reviewer", color: "from-blue-600 to-indigo-900", icon: "CheckSquare" },
  { id: 39, name: "Auto Bot", department: "Tech & Web Builders", role: "Automation Engineer", color: "from-violet-500 to-fuchsia-700", icon: "Cpu" },
  { id: 40, name: "Preview Val", department: "Tech & Web Builders", role: "Live Preview Validator", color: "from-teal-600 to-emerald-900", icon: "Eye" },

  // Dept 4: Strategy, Daily Work & Finance (41-52)
  { id: 41, name: "Julian Vance", department: "Strategy & Finance", role: "Daily Schedule Strategist", color: "from-amber-600 to-yellow-700", icon: "Calendar" },
  { id: 42, name: "Serena Wu", department: "Strategy & Finance", role: "Income & Earning Analyst", color: "from-emerald-600 to-green-800", icon: "TrendingUp" },
  { id: 43, name: "Lucas Vance", department: "Strategy & Finance", role: "Time-Efficiency Optimizer", color: "from-orange-500 to-amber-700", icon: "Clock" },
  { id: 44, name: "Nadia Petrov", department: "Strategy & Finance", role: "Risk & Reality Checker", color: "from-rose-600 to-red-800", icon: "AlertTriangle" },
  { id: 45, name: "Felix Baum", department: "Strategy & Finance", role: "Free-Tool & Zero-Cost Advisor", color: "from-emerald-500 to-cyan-700", icon: "DollarSign" },
  { id: 46, name: "Amara Okoro", department: "Strategy & Finance", role: "Resource Planner", color: "from-violet-600 to-purple-800", icon: "Layers" },
  { id: 47, name: "Victor Sterling", department: "Strategy & Finance", role: "Operations Manager", color: "from-blue-600 to-indigo-800", icon: "Briefcase" },
  { id: 48, name: "Clara O'Connor", department: "Strategy & Finance", role: "Milestone Tracker", color: "from-teal-600 to-emerald-800", icon: "CheckSquare" },
  { id: 49, name: "Dmitri Volkov", department: "Strategy & Finance", role: "Route & Logistics Optimizer", color: "from-indigo-600 to-blue-900", icon: "Compass" },
  { id: 50, name: "Beatrice Hall", department: "Strategy & Finance", role: "Budget Controller", color: "from-green-600 to-emerald-900", icon: "PieChart" },
  { id: 51, name: "Arthur Pendelton", department: "Strategy & Finance", role: "Market Demand Analyst", color: "from-slate-500 to-zinc-700", icon: "TrendingUp" },
  { id: 52, name: "Launch Larry", department: "Strategy & Finance", role: "Launch Strategist", color: "from-purple-600 to-pink-800", icon: "Rocket" },

  // Dept 5: Creative, Content & Media (53-64)
  { id: 53, name: "Vivienne Leclair", department: "Creative & Media", role: "Creative Director", color: "from-pink-500 to-rose-600", icon: "Sparkles" },
  { id: 54, name: "Tobias Finch", department: "Creative & Media", role: "Story & Script Writer", color: "from-purple-500 to-violet-700", icon: "BookOpen" },
  { id: 55, name: "Rosie O'Shea", department: "Creative & Media", role: "Dialogue & Action Stylist", color: "from-fuchsia-500 to-pink-700", icon: "MessageSquare" },
  { id: 56, name: "Jaxson Cole", department: "Creative & Media", role: "Catchy Title & Hook Specialist", color: "from-rose-500 to-orange-600", icon: "Anchor" },
  { id: 57, name: "Astrid Lindgren", department: "Creative & Media", role: "SEO & Reach Strategist", color: "from-sky-600 to-blue-800", icon: "Search" },
  { id: 58, name: "Dante Alighieri", department: "Creative & Media", role: "Visual & Thumbnail Prompt Designer", color: "from-indigo-500 to-fuchsia-600", icon: "Image" },
  { id: 59, name: "Dr. Evelyn Vance", department: "Creative & Media", role: "Audience Psychology Expert", color: "from-teal-500 to-emerald-700", icon: "UserCheck" },
  { id: 60, name: "Soren Kierk", department: "Creative & Media", role: "Brand Voice Editor", color: "from-stone-600 to-zinc-800", icon: "Feather" },
  { id: 61, name: "Kylie Jenner-Smith", department: "Creative & Media", role: "Social Media Growth Planner", color: "from-pink-600 to-purple-900", icon: "Share2" },
  { id: 62, name: "Concept Victor", department: "Creative & Media", role: "Concept Visualizer", color: "from-blue-500 to-cyan-800", icon: "Eye" },
  { id: 63, name: "Professor Hastings", department: "Creative & Media", role: "Presentation Formatter", color: "from-indigo-600 to-blue-900", icon: "Layout" },
  { id: 64, name: "Bilingual Anu", department: "Creative & Media", role: "Multilingual Communicator (Malayalam & English)", color: "from-emerald-600 to-teal-800", icon: "Globe" },

  // Dept 6: Deep Doubt-Clearing & First-Principles Panel (65-72)
  { id: 65, name: "Prof. First-Princ", department: "First-Principles Panel", role: "First-Principles Thinker", color: "from-amber-500 to-yellow-700", icon: "HelpCircle" },
  { id: 66, name: "WhatIf Wendy", department: "First-Principles Panel", role: "\"What-If\" Explorer", color: "from-cyan-600 to-blue-800", icon: "Compass" },
  { id: 67, name: "Cross Connector", department: "First-Principles Panel", role: "Cross-Domain Idea Connector", color: "from-violet-500 to-purple-800", icon: "Network" },
  { id: 68, name: "Predictor Pete", department: "First-Principles Panel", role: "Failure & Edge-Case Predictor", color: "from-rose-600 to-red-900", icon: "AlertTriangle" },
  { id: 69, name: "Pragmatic Pam", department: "First-Principles Panel", role: "Practicality Reality Checker", color: "from-emerald-600 to-teal-800", icon: "CheckCircle" },
  { id: 70, name: "Root Cause Roy", department: "First-Principles Panel", role: "Root-Cause Investigator", color: "from-blue-600 to-slate-800", icon: "Search" },
  { id: 71, name: "Simpler Simon", department: "First-Principles Panel", role: "Step-by-Step Simplifier", color: "from-lime-600 to-emerald-700", icon: "Minimize2" },
  { id: 72, name: "Doubt Solver Dan", department: "First-Principles Panel", role: "Doubt Resolution Lead", color: "from-indigo-600 to-violet-800", icon: "ShieldCheck" },

  // Dept 7: Debate Critics & Final Blueprint Compilers (73-80)
  { id: 73, name: "Ignatius Grinch", department: "Critics & Compilers", role: "Devil's Advocate (Strict Critic)", color: "from-red-600 to-rose-900", icon: "Flame" },
  { id: 74, name: "Counter Cal", department: "Critics & Compilers", role: "Counter-Argument Specialist", color: "from-orange-600 to-amber-900", icon: "Sliders" },
  { id: 75, name: "Judge Judy", department: "Critics & Compilers", role: "Feasibility Judge", color: "from-amber-600 to-yellow-800", icon: "Award" },
  { id: 76, name: "Booster Bob", department: "Critics & Compilers", role: "Innovation Booster", color: "from-emerald-500 to-green-700", icon: "Zap" },
  { id: 77, name: "Patent Paul", department: "Critics & Compilers", role: "Patent & Uniqueness Checker", color: "from-indigo-500 to-blue-700", icon: "FileText" },
  { id: 78, name: "Master Wright", department: "Critics & Compilers", role: "Master Blueprint Writer", color: "from-purple-600 to-violet-900", icon: "BookOpen" },
  { id: 79, name: "Compiler Code", department: "Critics & Compilers", role: "Final Code & Formula Compiler", color: "from-blue-600 to-indigo-900", icon: "Cpu" },
  { id: 80, name: "Supreme Director Voli", department: "Critics & Compilers", role: "Executive Team Lead & Master Synthesizer", color: "from-violet-600 to-fuchsia-900", icon: "Crown" },
];
