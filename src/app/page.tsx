import Link from "next/link";
import { ArrowRight, Shield, Bug, Wrench, Flag, FileCode } from "lucide-react";
import { getAllPosts } from "@/lib/content";
import PostCard from "@/components/post-card";

const features = [
  {
    icon: Bug,
    title: "Web Vulnerabilities",
    description: "In-depth analysis of SQLi, XSS, IDOR, SSRF, and more OWASP Top 10 vulnerabilities.",
    href: "/posts?category=vulnerability",
    color: "from-red-500 to-orange-500",
    iconColor: "text-red-400",
  },
  {
    icon: Wrench,
    title: "Pentest Tools",
    description: "Hands-on guides for Burp Suite, Nmap, Metasploit, and essential security tools.",
    href: "/posts?category=tool",
    color: "from-cyan-500 to-blue-500",
    iconColor: "text-cyan-400",
  },
  {
    icon: Flag,
    title: "CTF Writeups",
    description: "Step-by-step walkthroughs of web CTF challenges and lab exercises.",
    href: "/posts?category=writeup",
    color: "from-amber-500 to-yellow-500",
    iconColor: "text-amber-400",
  },
  {
    icon: FileCode,
    title: "Payload Cheatsheets",
    description: "Quick-reference payload collections for SQL injection, XSS, path traversal, and more.",
    href: "/cheatsheets",
    color: "from-emerald-500 to-teal-500",
    iconColor: "text-emerald-400",
  },
];

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/DuongNT.22.05",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
      </svg>
    ),
    hoverClass: "hover:text-blue-400 hover:border-blue-400/40 hover:bg-blue-500/10 hover:shadow-blue-500/20",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/tungduong_05",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
    hoverClass: "hover:text-pink-400 hover:border-pink-400/40 hover:bg-pink-500/10 hover:shadow-pink-500/20",
  },
  {
    name: "GitHub",
    href: "https://github.com/tungduongNT332",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    ),
    hoverClass: "hover:text-slate-200 hover:border-slate-500/40 hover:bg-slate-700/30 hover:shadow-slate-500/20",
  },
];

export default function HomePage() {
  const posts = getAllPosts().slice(0, 6);

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background gradient orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-violet-500/10 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="text-center max-w-3xl mx-auto">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/5 px-4 py-1.5">
              <Shield className="h-4 w-4 text-violet-400" />
              <span className="text-xs font-medium text-violet-300">
                Security Research &amp; Education
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              <span className="text-slate-100">Learn </span>
              <span className="bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Web Security
              </span>
              <br />
              <span className="text-slate-100">the Right Way</span>
            </h1>

            <p className="text-lg text-slate-400 leading-relaxed mb-8 max-w-2xl mx-auto">
              Deep-dive into web vulnerabilities, master pentesting tools, solve CTF challenges,
              and build your payload arsenal — all in one place.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
              <Link
                href="/posts"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-500 to-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 transition-all hover:-translate-y-0.5"
              >
                Browse Posts
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Social Media Icons */}
            <div className="flex items-center justify-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className={`flex items-center justify-center h-11 w-11 rounded-xl border border-slate-700/60 bg-slate-900/50 text-slate-400 shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${social.hoverClass}`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Link
                key={feature.title}
                href={feature.href}
                className="group relative rounded-xl border border-slate-800/60 bg-slate-900/30 p-6 transition-all duration-300 hover:border-slate-700 hover:bg-slate-800/40 hover:-translate-y-0.5"
              >
                <div
                  className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${feature.color} bg-opacity-10`}
                >
                  <Icon className={`h-5 w-5 ${feature.iconColor}`} />
                </div>
                <h3 className="mb-2 text-base font-semibold text-slate-200 group-hover:text-white transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {feature.description}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Latest Posts */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-100">Latest Posts</h2>
            <p className="mt-1 text-sm text-slate-500">
              Recently published articles and writeups
            </p>
          </div>
          <Link
            href="/posts"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-violet-400 hover:text-violet-300 transition-colors"
          >
            View all
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {posts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 rounded-xl border border-dashed border-slate-800">
            <p className="text-slate-500">
              No posts yet. Add <code className="text-violet-400">.mdx</code> files to the{" "}
              <code className="text-violet-400">/content</code> directory to get started.
            </p>
          </div>
        )}
      </section>
    </>
  );
}
