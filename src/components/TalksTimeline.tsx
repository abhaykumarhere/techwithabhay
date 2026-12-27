import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { header } from "@/assets";
import { cn } from "@/lib/utils";
import { buttonVariants } from "./ui/button";
import { Reveal } from "./ui/reveal";
import { ViewContainer } from "./ui/view-container";

const SESSIONIZE_URL = "https://sessionize.com/abhaykumarhere/";
const CLUSTERVERSE_URL =
	"https://ocgroups.dev/cncf/group/9qb7ddk/event/g9p7nqs";
const CLUSTERVERSE_LINKEDIN_URL =
	"https://www.linkedin.com/posts/abhaykumar-here_cloudnative-kubernetes-devops-ugcPost-7507110833064210432-nNqc/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEa7388Bn9cEdWDMc3dXb1BT2Jn342vBEKk";
const KUBEASTRA_URL = "https://ocgroups.dev/cncf/group/9qb7ddk/event/22dmkpv";
const KUBEASTRA_LINKEDIN_URL =
	"https://www.linkedin.com/posts/abhaykumar-here_kubeastra-cloudnative-cncf-ugcPost-7514851558300397568-0Kn7/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEa7388Bn9cEdWDMc3dXb1BT2Jn342vBEKk";

const clusterVerseTopic = {
	title: "ClusterVerse – CNCF Kolkata Community Meetup",
	description:
		"ClusterVerse is CNCF Kolkata's flagship cloud-native community meetup, bringing together developers, platform engineers, SREs, DevOps practitioners, architects, students, open-source contributors, and technology leaders to explore the ever-evolving cloud-native ecosystem.",
	event: {
		location: "Kolkata, WB",
		name: "Cloud Native Kolkata Community Meetup",
	},
	titleHref: CLUSTERVERSE_URL,
	arrowHref: CLUSTERVERSE_LINKEDIN_URL,
	arrowLabel: "LinkedIn",
	date: "SEP 19",
};
const talkTopics = [
	{ ...clusterVerseTopic, id: "clusterverse-event" },
	{
		...clusterVerseTopic,
		id: "kubeastra-event",
		title: "KubeAstra – Where the Power of Shakti Meets the Scale of Kubernetes",
		description:
			"KubeAstra is a community-driven cloud-native gathering inspired by the spirit, energy, and celebration of Durga Puja—one of the largest cultural festivals in India—and powered by the innovation of the Kubernetes and Cloud Native ecosystem.",
		event: {
			location: "Kolkata, WB",
			name: "Cloud Native Kolkata Community Meetup",
		},
		titleHref: KUBEASTRA_URL,
		arrowHref: KUBEASTRA_LINKEDIN_URL,
		date: "OCT 10",
	},
];

const TalksTimeline = () => {
	return (
		<section className="py-8 md:py-12">
			<ViewContainer className="lg:px-12">
				<Reveal>
					<div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
						<div>
							<h1 className="font-display text-4xl font-normal tracking-tight md:text-5xl">
								Sessions &amp; Talks
							</h1>
							<p className="mt-3 max-w-2xl text-base leading-relaxed text-gray-500">
								Topics I speak about across cloud native,
								DevOps, and infrastructure.
							</p>
						</div>
						<Link
							href={SESSIONIZE_URL}
							target="_blank"
							rel="noreferrer noopener"
							className="group inline-flex h-9 w-[155px] items-center justify-center gap-1.5 self-start rounded border border-white/50 bg-[#0a0a0c] px-3 font-sans text-[11px] font-normal uppercase tracking-[0.08em] text-white transition-colors hover:border-white/70 hover:bg-[#151518] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
						>
							View all talks
							<ArrowUpRight
								aria-hidden="true"
								className="h-3.5 w-3.5 text-white transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-green-400 group-focus-visible:translate-x-0.5 group-focus-visible:-translate-y-0.5 group-focus-visible:text-green-400"
							/>
						</Link>
					</div>

					<div className="mt-8">
						<div className="relative space-y-7 lg:mx-3">
							{talkTopics.map((topic, index) => {
								const isFirst = index === 0;
								const isLast = index === talkTopics.length - 1;

								return (
									<div
										key={topic.id}
										className="relative pl-14 sm:pl-16"
									>
										{!isFirst && (
											<div
												aria-hidden="true"
												className="absolute bottom-1/2 left-5 top-0 w-px bg-white/25"
											/>
										)}
										{!isLast && (
											<div
												aria-hidden="true"
												className="absolute -bottom-7 left-5 top-1/2 w-px bg-white/25"
											/>
										)}
										<div className="absolute left-0 top-1/2 flex h-8 w-14 -translate-y-1/2 items-center justify-center rounded-xl border border-white/40 bg-[#0a0a0c] text-white shadow-sm">
											<span className="font-mono text-[10px] font-bold tracking-tight">
												{topic.date}
											</span>
										</div>
										<Reveal
											delay={index * 80}
											className="rounded-xl border border-gray-900/20 bg-background p-4 transition-colors hover:border-gray-400/30 sm:p-5"
										>
											<div className="relative">
												<h3 className="pr-12 font-sans text-base font-normal leading-snug">
													{topic.titleHref ? (
														<Link
															href={
																topic.titleHref
															}
															target="_blank"
															rel="noreferrer noopener"
															className="text-[#ff6b00] decoration-transparent decoration-1 underline-offset-4 transition-colors hover:text-[#ff6b00] hover:underline hover:decoration-[#ff6b00] focus-visible:text-[#ff6b00] focus-visible:underline focus-visible:decoration-[#ff6b00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
														>
															{topic.title}
														</Link>
													) : (
														topic.title
													)}
												</h3>
												<Link
													href={topic.arrowHref}
													target="_blank"
													rel="noreferrer noopener"
													aria-label={`View ${topic.title} on ${topic.arrowLabel}`}
													className="group absolute top-0 right-0 flex h-9 w-9 shrink-0 items-center justify-center rounded border border-white/30 text-white transition-colors duration-200 hover:border-green-500 hover:bg-green-500/10 hover:text-green-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
												>
													<ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
												</Link>
											</div>
											{topic.event && (
												<p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
													<span className="inline-flex items-center gap-1.5">
														<MapPin
															aria-hidden="true"
															className="h-3.5 w-3.5 shrink-0 text-red-500"
														/>
														<span className="font-mono text-xs uppercase tracking-wide text-gray-500">
															{
																topic.event
																	.location
															}
														</span>
													</span>
													<span className="inline-flex items-center gap-1.5">
														<CalendarDays
															aria-hidden="true"
															className="h-3.5 w-3.5 shrink-0 text-primary-500"
														/>
														<span className="font-mono text-xs uppercase tracking-wide text-gray-500">
															{topic.event.name}
														</span>
													</span>
												</p>
											)}
											<p className="mt-2 text-sm leading-relaxed text-gray-400">
												{topic.description}
											</p>
										</Reveal>
									</div>
								);
							})}
						</div>
					</div>
				</Reveal>
			</ViewContainer>
			<div
				aria-hidden="true"
				className="mt-10 w-full border-t border-white/10"
			/>
			<ViewContainer className="lg:px-12">
				<Reveal className="mt-10 overflow-hidden rounded-xl border border-gray-900/10 bg-gray-900 p-6 text-white md:p-10">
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
							<h2 className="font-display text-3xl font-normal md:text-4xl">
								Invite me at your event?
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
								"group justify-self-start bg-primary-500 font-bold text-white hover:bg-primary-500/90 md:justify-self-end",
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
