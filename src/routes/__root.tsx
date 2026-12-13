import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { FOUNDER, INVESTOR_FAQ } from "@/lib/fund";
import appCss from "../styles.css?url";

const APP_NAME = "Ihsan Ullah · GhostForge AI & Agentic OS — Pre-Seed AI Venture";

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "#founder",
      name: FOUNDER.name,
      jobTitle: FOUNDER.role,
      email: `mailto:${FOUNDER.email}`,
      sameAs: [FOUNDER.github, FOUNDER.linkedin],
      alumniOf: "Sarhad University of Science and Information Technology",
      knowsAbout: [
        "Multi-Agent AI Systems",
        "Autonomous AI Security",
        "Cybersecurity Penetration Testing",
        "LLM Failover Orchestration",
        "FastAPI",
        "Qdrant Vector Databases",
      ],
    },
    {
      "@type": "SoftwareApplication",
      name: "GhostForge AI",
      applicationCategory: "SecurityApplication",
      operatingSystem: "Linux, Cloud",
      description:
        "Autonomous Meta-Controller, Executor, and Critic purple-team AI security platform spanning 13 integrated security tools with Qdrant RAG memory.",
      author: { "@id": "#founder" },
    },
    {
      "@type": "SoftwareApplication",
      name: "Agentic OS",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Cross-platform",
      description:
        "Self-hosted multi-LLM orchestration platform achieving 99.5% failover reliability across Gemini, Groq, and OpenRouter.",
      author: { "@id": "#founder" },
    },
    {
      "@type": "FAQPage",
      mainEntity: INVESTOR_FAQ.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ],
};

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      {
        name: "description",
        content:
          "Back GhostForge AI & Agentic OS by Ihsan Ullah (CEH & CAISR). Autonomous AI security & multi-agent systems raising a $15,000 commercial launch tranche.",
      },
      {
        name: "keywords",
        content:
          "Ihsan Ullah, GhostForge AI, Agentic OS, AI Security Startup, Autonomous Purple Team AI, Multi-Agent Systems, Pre-Seed AI Venture, Angel Investment, Design Partner Pilot, Cybersecurity AI",
      },
      { name: "author", content: FOUNDER.name },
      {
        name: "robots",
        content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      { name: "theme-color", content: "#0c0d11" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Outfit:wght@400;500;600&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(STRUCTURED_DATA),
      },
    ],
  }),
  component: () => (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
