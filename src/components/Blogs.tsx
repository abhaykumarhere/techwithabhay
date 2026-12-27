"use client";

import { ArrowUpRight, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { header } from "@/assets";
import { cn } from "@/lib/utils";
import type { GeneralComponent } from "@/types";
import { Reveal } from "./ui/reveal";
import { ViewContainer } from "./ui/view-container";

const READ_MORE_BLOG_URL = "https://abhaykumarhere.github.io/read-my-blog/";

const blogPosts = [
	{
		title: "Microservices Architecture: A Beginner-Friendly Guide",
		category: "Architecture",
		description:
			"A beginner-friendly guide to microservices, scalability, and resilient application design.",
		url: "https://abhaykumarhere.hashnode.dev/microservices-architecture-a-beginner-friendly-guide",
		image: "https://cdn.hashnode.com/uploads/covers/667d1d770c5e1c3214509b83/ef00a62d-df5c-437d-b827-32fde56d904e.jpg",
		publishedAt: "2026-06-07",
		publishedLabel: "JUN 07, 2026",
	},
	{
		title: "GitHub Actions Fundamentals: Automate Everything — From Code Push to Production",
		category: "CI/CD",
		description:
			"Automate testing, builds, and deployments with GitHub Actions workflows.",
		url: "https://abhaykumarhere.hashnode.dev/github-actions-fundamentals-automate-everything-from-code-push-to-production",
		image: "https://cdn.hashnode.com/uploads/covers/667d1d770c5e1c3214509b83/8f65ae19-ac0c-4e49-9376-4bc72a1081e0.jpg",
		publishedAt: "2026-05-27",
		publishedLabel: "MAY 27, 2026",
	},
	{
		title: "Kubernetes Fundamentals: Container Orchestration from Architecture to Deployment",
		category: "Kubernetes",
		description:
			"Explore container orchestration, Kubernetes architecture, and the path to deployment.",
		url: "https://abhaykumarhere.hashnode.dev/kubernetes-fundamentals-container-orchestration-from-architecture-to-deployment",
		image: "https://cdn.hashnode.com/uploads/covers/667d1d770c5e1c3214509b83/2adc9157-bd94-4f6e-b4a9-73b246346107.png",
		publishedAt: "2026-05-24",
		publishedLabel: "MAY 24, 2026",
	},
	{
		title: "Docker Fundamentals: From Architecture to Your First Container",
		category: "Docker",
		description:
			"Learn Docker architecture and the fundamentals behind running your first container.",
		url: "https://abhaykumarhere.hashnode.dev/getting-started-with-docker",
		image: "https://cdn.hashnode.com/res/hashnode/image/upload/v1766434821159/72d9da69-1d7f-4727-9fab-b8cbe435baea.png",
		publishedAt: "2025-12-22",
		publishedLabel: "DEC 22, 2025",
	},
	{
		title: "15 Essential Linux Terminal Commands",
		category: "Linux",
		description:
			"A practical guide to Linux terminal commands for everyday development and troubleshooting.",
		url: "https://abhaykumarhere.hashnode.dev/15-essential-linux-terminal-commands-deleted",
		image: "https://cdn.hashnode.com/res/hashnode/image/upload/v1766419648313/2763fc2f-9b69-426d-a7fb-39f096610992.jpeg",
		publishedAt: "2025-12-22",
		publishedLabel: "DEC 22, 2025",
	},
] as const;

const categories = [
	"All",
	"Architecture",
	"Docker",
	"Kubernetes",
	"CI/CD",
	"Linux",
] as const;

type BlogCategory = (typeof categories)[number];

const Blogs = ({ className, ...props }: GeneralComponent) => {
	const pathname = usePathname();
	const [activeCategory, setActiveCategory] = useState<BlogCategory>("All");
	const [search, setSearch] = useState("");
	const searchTerm = search.trim().toLowerCase();

	const filteredPosts = blogPosts.filter(post => {
		const matchesCategory =
			activeCategory === "All" || post.category === activeCategory;
		const matchesSearch =
			searchTerm.length === 0 ||
			`${post.title} ${post.category} ${post.description}`
				.toLowerCase()
				.includes(searchTerm);
		return matchesCategory && matchesSearch;
	});
	return (
		<section
			id="blogs"
			className={cn(className, "pt-8 pb-8 md:pt-12 md:pb-8")}
			{...props}
		>
			<ViewContainer className="lg:px-12">
				<Reveal>
					<div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
						<div>
							<h2 className="font-display text-4xl font-normal tracking-tight md:text-5xl">
								Blog
							</h2>
							<p className="mt-3 max-w-2xl text-base leading-relaxed text-gray-500">
								Articles and insights on cloud native, DevOps,
								and AI infrastructure.
							</p>
						</div>
						{pathname === "/blog" ? (
							<Link
								href={READ_MORE_BLOG_URL}
								target="_blank"
								rel="noreferrer noopener"
								className="group inline-flex h-9 w-[155px] items-center justify-center gap-1.5 self-start rounded border border-white/50 bg-[#0a0a0c] px-3 font-sans text-[11px] font-normal uppercase tracking-[0.08em] text-white transition-colors hover:border-white/70 hover:bg-[#151518] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
							>
								View all posts
								<ArrowUpRight
									aria-hidden="true"
									className="h-3.5 w-3.5 text-white transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-green-400 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5 group-focus-visible:text-green-400"
								/>
							</Link>
						) : (
							<Link
								href="/blog"
								className="group inline-flex h-9 w-[155px] items-center justify-center gap-1.5 self-start rounded border border-white/50 bg-[#0a0a0c] px-3 font-sans text-[11px] font-normal uppercase tracking-[0.08em] text-white transition-colors hover:border-white/70 hover:bg-[#151518] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
							>
								View all posts
								<ArrowUpRight
									aria-hidden="true"
									className="h-3.5 w-3.5 text-white transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-green-400 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5 group-focus-visible:text-green-400"
								/>
							</Link>
						)}
					</div>

					<div className="mt-7 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
						<fieldset
							aria-label="Filter blog posts by category"
							className="flex min-w-0 flex-wrap gap-2"
						>
							{categories.map(category => {
								const count =
									category === "All"
										? blogPosts.length
										: blogPosts.filter(
												post =>
													post.category === category,
											).length;
								const isActive = activeCategory === category;

								return (
									<button
										key={category}
										type="button"
										aria-pressed={isActive}
										onClick={() =>
											setActiveCategory(category)
										}
										className={cn(
											"inline-flex h-9 items-center gap-1.5 rounded border px-3 font-mono text-xs uppercase tracking-wide text-gray-900 transition-colors duration-200 focus-visible:outline-none",
											isActive
												? "border-primary-500 bg-primary-500/10"
												: "border-gray-900/30 hover:border-green-500 hover:bg-green-500/10 focus-visible:border-green-500 focus-visible:bg-green-500/10",
										)}
									>
										{category}
										<span className="opacity-70">
											{count}
										</span>
									</button>
								);
							})}
						</fieldset>

						<div className="lg:w-80 lg:shrink-0">
							<label className="relative block w-full sm:max-w-xs">
								<Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-500" />
								<input
									type="search"
									value={search}
									onChange={event =>
										setSearch(event.target.value)
									}
									placeholder="Search blog posts"
									aria-label="Search blog posts"
									className="h-9 w-full rounded border border-gray-900/30 bg-background/70 pl-9 pr-3 font-mono text-xs text-gray-900 outline-none transition-colors duration-200 placeholder:text-gray-500 hover:bg-gray-900/5 focus-visible:border-gray-900/50"
								/>
							</label>
						</div>
					</div>

					{filteredPosts.length > 0 ? (
						<div className="mx-auto mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:-ml-8 lg:mr-0 lg:w-[calc(100%_+_64px)] lg:gap-8 lg:max-w-[1064px] xl:ml-auto xl:mr-auto xl:w-full">
							{filteredPosts.map((post, index) => (
								<Link
									key={post.url}
									href={post.url}
									target="_blank"
									rel="noreferrer noopener"
									className="flex h-full flex-col overflow-hidden rounded-xl border border-gray-900/20 bg-background transition-transform duration-200 hover:scale-[1.02]"
								>
									<div className="relative aspect-[16/9] overflow-hidden bg-gray-100">
										<Image
											src={post.image}
											alt={`${post.title} cover`}
											fill
											sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
											className="object-cover"
											loading={
												index === 0 ? "eager" : "lazy"
											}
										/>
									</div>
									<div className="flex flex-1 flex-col p-3 sm:p-4">
										<div className="flex items-center justify-between gap-2 border-b border-gray-900/15 pb-3">
											<span className="border border-gray-900/15 px-2 py-1 font-mono text-[10px] uppercase tracking-wide text-gray-500">
												{post.category}
											</span>
											<time
												dateTime={post.publishedAt}
												className="font-mono text-[10px] uppercase tracking-wide text-gray-500"
											>
												{post.publishedLabel}
											</time>
										</div>
										<h3 className="mt-4 line-clamp-2 font-sans text-base font-semibold leading-snug sm:text-lg">
											{post.title}
										</h3>
										<p className="mt-2 line-clamp-3 text-sm leading-relaxed text-gray-500">
											{post.description}
										</p>
										<div className="mt-auto flex items-center justify-between pt-3 text-xs">
											<span className="flex items-center gap-2">
												<Image
													src={header}
													alt=""
													width={24}
													height={24}
													className="h-6 w-6 rounded-full object-cover"
												/>
												Abhay Kumar
											</span>
											<ArrowUpRight className="h-4 w-4" />
										</div>
									</div>
								</Link>
							))}
						</div>
					) : (
						<p className="mt-7 border border-gray-900/15 px-5 py-8 text-center text-sm text-gray-500">
							No articles match your search.
						</p>
					)}
				</Reveal>
			</ViewContainer>
		</section>
	);
};

export default Blogs;
