export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  category: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  year: number;
}

export const projects: Project[] = [
  {
    slug: "ai-saas-platform",
    title: "AI SaaS Platform",
    description:
      "A full-stack AI-powered SaaS platform with real-time collaboration, GPT-4 integration, and subscription billing via Stripe.",
    longDescription:
      "Built a comprehensive SaaS platform that leverages OpenAI's GPT-4 API to provide intelligent content generation, code assistance, and data analysis. Features include real-time collaboration using WebSockets, team workspaces, usage-based billing with Stripe, and a rich text editor. The platform handles 10,000+ monthly active users with 99.9% uptime.",
    image: "https://cdn.dribbble.com/userupload/46471557/file/b066db4f87f0882cf07bffe75044e9ec.png?resize=752x&vertical=center",
    tags: ["Next.js", "TypeScript", "OpenAI", "Stripe", "PostgreSQL", "Prisma"],
    category: "Full Stack",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true,
    year: 2024,
  },
  {
    slug: "ecommerce-marketplace",
    title: "E-Commerce Marketplace",
    description:
      "A multi-vendor marketplace with real-time inventory, advanced search, and a seamless checkout experience built with Next.js and Supabase.",
    longDescription:
      "Developed a scalable multi-vendor e-commerce marketplace supporting hundreds of sellers. Features include Elasticsearch-powered product search, real-time inventory management, vendor dashboards, order tracking, and a mobile-first checkout flow. Integrated with multiple payment gateways and shipping providers.",
    image: "https://cdn.prod.website-files.com/63ed035045659239fcdacc78/64109ac324b18f29ad28f164_U7HWy8P3tDgpBLHcDwwGYp1qhN79h5eYNr5aQqSFdiLvmWJXZd35iRNitJwcNrp_12CGc52IenPbfLFiT_VWMoSMrUhx72kVPtX7j-bl5yS-AAyMhZBZRHJmNy7C-YqXDLtx4sj7IHp-64u1LAdVkWc.png",
    tags: ["Next.js", "Supabase", "Elasticsearch", "Tailwind CSS", "Redis"],
    category: "Full Stack",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true,
    year: 2024,
  },
  {
    slug: "devops-dashboard",
    title: "DevOps Monitoring Dashboard",
    description:
      "A real-time infrastructure monitoring dashboard with alerting, log aggregation, and performance metrics visualization.",
    longDescription:
      "Created a comprehensive DevOps monitoring solution that aggregates metrics from Kubernetes clusters, cloud services, and custom applications. Features real-time charts, configurable alerts, log streaming, incident management, and team notifications via Slack and PagerDuty.",
    image: "https://squaredup.com/_next/image/?url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2Fz7wg6mcy%2Fproduction-2025%2Fc9d71ca76dd6a9f8e8edec44a8ce46c41ca73c7a-1034x749.png%3Fq%3D100%26fit%3Dmax%26auto%3Dformat&w=3840&q=75",
    tags: ["React", "Node.js", "Grafana", "Prometheus", "Docker", "K8s"],
    category: "DevOps",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true,
    year: 2023,
  },
  {
    slug: "mobile-fitness-app",
    title: "Fitness Tracking App",
    description:
      "A cross-platform mobile fitness app with AI-powered workout recommendations, progress tracking, and social challenges.",
    longDescription:
      "Built a React Native fitness application with personalized AI workout plans, nutrition tracking, progress photos, and social features. Integrates with Apple Health and Google Fit for comprehensive health data. Features gamification elements including challenges, leaderboards, and achievement badges.",
    image: "https://images.ctfassets.net/lzny33ho1g45/4NNYvHAfgvBvIdCQicMl2O/a1952de331d9ece603e91368c16ee9d3/image6.jpg",
    tags: ["React Native", "Expo", "TypeScript", "Firebase", "TensorFlow"],
    category: "Mobile",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: false,
    year: 2023,
  },
  {
    slug: "design-system",
    title: "Open Source Design System",
    description:
      "A comprehensive React component library with 50+ accessible components, dark mode support, and full TypeScript types.",
    longDescription:
      "Designed and built an open-source React component library following WAI-ARIA accessibility standards. Includes 50+ components with full TypeScript support, dark/light themes, Storybook documentation, and automated visual regression testing. Used by 500+ developers on GitHub.",
    image: "https://www.datocms-assets.com/22695/1751314585-1664023742-component-library-vs-ds-image-4-component-libraries-contain-ui-elements-freepik.webp",
    tags: ["React", "TypeScript", "Storybook", "Radix UI", "CSS-in-JS"],
    category: "Frontend",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: false,
    year: 2023,
  },
  {
    slug: "blockchain-wallet",
    title: "Web3 Wallet & DeFi Dashboard",
    description:
      "A non-custodial Web3 wallet with DeFi protocol integrations, portfolio tracking, and cross-chain swaps.",
    longDescription:
      "Developed a browser-based Web3 wallet supporting Ethereum, Polygon, and Arbitrum networks. Features include token swaps via Uniswap, yield farming dashboard, NFT gallery, transaction history, and hardware wallet support via Ledger. Built with security-first principles and audited smart contract interactions.",
    image: "https://cdn.dribbble.com/userupload/15460354/file/original-c62c67b0cf10bd4171784b7b675c80b4.png?resize=752x&vertical=center",
    tags: ["React", "ethers.js", "Solidity", "Web3", "TypeScript"],
    category: "Web3",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: false,
    year: 2022,
  },
];

export const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
