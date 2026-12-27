import { ArrowUpRight, Cloud, GitBranch, Globe2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { header } from "@/assets";
import { cn } from "@/lib/utils";
import { buttonVariants } from "./ui/button";
import { Reveal } from "./ui/reveal";
import { SectionLabel } from "./ui/section-label";
import { ViewContainer } from "./ui/view-container";

const SESSIONIZE_URL = "https://sessionize.com/abhaykumarhere/";

const talkTopics = [
	{
		title: "Cloud Native & Platform Engineering",
		role: "Speaking topic",
		description:
			"Practical conversations about containerized workloads, Kubernetes-based systems, and real-world platform engineering challenges.",
		tags: ["Cloud Native", "Kubernetes", "Platform Engineering"],
		icon: Cloud,
	},
	{
		title: "DevOps & CI/CD",
		role: "Speaking topic",
		description:
			"Building automated delivery pipelines and taking systems from local development to reliable, production-grade environments.",
		tags: ["DevOps", "CI/CD", "Automation"],
		icon: GitBranch,
	},
	{
		title: "Open Source & CNCF",
		role: "Speaking topic",
		description:
			"Sharing perspectives on open-source contribution, the CNCF ecosystem, and building resilient, maintainable infrastructure.",
		tags: ["Open Source", "CNCF", "Infrastructure"],
		icon: Globe2,
	},
];

const TalksTimeline = () => {
	return (
		<section className="py-8 md:py-12">
			<ViewContainer>
				<Reveal>
					<div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
						<div>
							<SectionLabel index="02" className="text-gray-600">
								Talks
							</SectionLabel>
							<h1 className="mt-4 font-display text-4xl font-normal tracking-tight md:text-5xl">
								Talks &amp; speaking
							</h1>
							<p className="mt-3 max-w-2xl text-base leading-relaxed text-gray-500">
								Topics I speak about across cloud native,
								DevOps, open source, and infrastructure.
							</p>
						</div>
						<Link
							href={SESSIONIZE_URL}
							target="_blank"
							rel="noreferrer noopener"
							className="inline-flex h-9 items-center gap-2 self-start rounded border border-gray-900/20 px-3 font-mono text-xs uppercase tracking-wide text-gray-600 transition-colors hover:border-primary-500 hover:text-gray-900"
						>
							Sessionize profile
							<ArrowUpRight className="h-3.5 w-3.5" />
						</Link>
					</div>

					<div className="relative mt-8 space-y-4">
						<div
							aria-hidden="true"
							className="absolute bottom-8 left-5 top-8 w-px bg-primary-500/30"
						/>
						{talkTopics.map((topic, index) => {
							const Icon = topic.icon;

							return (
								<div
									key={topic.title}
									className="relative pl-14 sm:pl-16"
								>
									<div className="absolute left-0 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-gray-900/10 bg-background text-primary-500 shadow-sm">
										<Icon className="h-5 w-5" />
									</div>
									<Reveal
										delay={index * 80}
										className="rounded-lg border border-gray-900/15 bg-white p-5 transition-colors hover:border-primary-500/40 sm:p-6"
									>
										<div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
											<div>
												<h2 className="text-base font-semibold text-gray-900 sm:text-lg">
													{topic.title}
												</h2>
												<p className="mt-1 font-mono text-xs text-gray-600">
													{topic.role}
												</p>
											</div>
											<span className="shrink-0 font-mono text-xs text-gray-500">
												Topic{" "}
												{String(index + 1).padStart(
													2,
													"0",
												)}
											</span>
										</div>
										<p className="mt-4 text-sm leading-relaxed text-gray-600 sm:text-base">
											{topic.description}
										</p>
										<ul className="mt-4 flex flex-wrap gap-2">
											{topic.tags.map(tag => (
												<li
													key={tag}
													className="rounded border border-gray-900/15 px-2 py-1 font-mono text-[10px] font-medium text-gray-700"
												>
													{tag}
												</li>
											))}
										</ul>
									</Reveal>
								</div>
							);
						})}
					</div>
				</Reveal>
				<Reveal className="mt-12 overflow-hidden rounded-3xl border border-gray-900/10 bg-gray-900 p-6 text-white md:p-10">
					<div className="grid items-center gap-7 md:grid-cols-[144px_minmax(0,1fr)_auto] md:gap-8">
						<div className="relative mx-auto h-36 w-36 rounded-full border border-primary-500/40 p-1 md:mx-0">
							<div className="relative h-full w-full overflow-hidden rounded-full">
								<Image
									src={header}
									alt="Abhay Kumar"
									fill
									sizes="144px"
									className="object-cover"
								/>
							</div>
						</div>
						<div>
							<p className="font-mono text-xs text-gray-400">
								<span className="text-primary-500">&gt;</span>{" "}
								kubectl create invite --speaker=abhaykumarhere
							</p>
							<h2 className="mt-3 font-display text-3xl font-normal md:text-4xl">
								Want me at your event?
							</h2>
							<p className="mt-3 max-w-xl text-sm leading-relaxed text-gray-300 sm:text-base">
								I speak about{" "}
								<span className="text-primary-500">
									cloud native, DevOps, and AI infrastructure
								</span>
								, and building{" "}
								<span className="text-primary-500">
									open-source communities
								</span>
								.
							</p>
						</div>
						<Link
							href={SESSIONIZE_URL}
							target="_blank"
							rel="noreferrer noopener"
							className={cn(
								buttonVariants({
									variant: "default",
									size: "lg",
								}),
								"group justify-self-start bg-primary-500 text-gray-900 hover:bg-primary-500/90 md:justify-self-end",
							)}
						>
							Invite me to speak
							<ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
						</Link>
					</div>
				</Reveal>
			</ViewContainer>
		</section>
	);
};

export default TalksTimeline;
