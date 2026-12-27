import { ArrowRight, ArrowUpRight, Award } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { header } from "@/assets";
import { cncfLogo } from "@/assets/logos";
import {
	Header,
	HeaderContent,
	HeaderCta,
	HeaderDescription,
	HeaderEyebrow,
	HeaderImage,
	HeaderTitle,
} from "@/components/Header";
import LogoMarquee from "@/components/LogoMarquee";
import Newsletter from "@/components/Newsletter";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { ViewContainer } from "@/components/ui/view-container";
import WeMakeDevs from "@/components/WeMakeDevs";
import YouTube from "@/components/YouTube";
import { COLLAB_URL } from "@/constants";
import { cn } from "@/lib/utils";

export default function Home() {
	return (
		<main>
			<Header>
				<HeaderContent className="lg:translate-x-8">
					<HeaderEyebrow>
						Cloud & DevOps Engineer / Open Source @ CNCF
					</HeaderEyebrow>
					<HeaderTitle>
						Cloud Native, AI Infrastructure &amp; Developer
						Relations.
					</HeaderTitle>
					<HeaderDescription>
						I work across Cloud, DevOps, and Cloud Native
						technologies, with hands-on experience in building cloud
						infrastructure, automating application delivery, and
						deploying containerized workloads.
						<br />
						<br />
						My work extends into AI Infrastructure and LLMOps,
						including model serving, GPU-based inference,
						autoscaling, and intelligent operational automation. I
						focus on solving infrastructure challenges,
						understanding system behaviour, and building scalable,
						reliable, secure, and maintainable systems.
					</HeaderDescription>
					<HeaderCta>
						<Link
							href="/blog"
							className={cn(
								buttonVariants({
									variant: "outline",
									size: "lg",
								}),
								"group",
							)}
						>
							Read my blog
							<ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
						</Link>
						<Link
							href={COLLAB_URL}
							target="_blank"
							rel="noreferrer noopener"
							className={cn(
								buttonVariants({
									variant: "default",
									size: "lg",
								}),
								"group",
							)}
						>
							Work with me
							<ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
						</Link>
					</HeaderCta>
				</HeaderContent>
				<HeaderImage src={header} alt="Abhay Kumar">
					<span className="block font-display text-xl font-medium leading-none text-gray-900">
						Abhay Kumar
					</span>
					<span className="mt-2 block font-mono text-[9px] uppercase tracking-[0.14em] text-gray-500">
						Cloud & DevOps Engineer
					</span>
				</HeaderImage>
			</Header>
			<section
				aria-label="Credentials and organizations"
				className="pb-14 md:pb-20"
			>
				<ViewContainer>
					<Reveal>
						<div className="grid gap-3 sm:grid-cols-2 md:max-w-[600px]">
							<article className="flex items-center gap-3 rounded-xl border border-blue-400/20 bg-blue-950/40 p-3">
								<div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-gray-200">
									<Image
										src={cncfLogo}
										alt=""
										fill
										sizes="48px"
										className="object-cover object-left"
									/>
								</div>
								<div className="min-w-0">
									<h3 className="text-sm font-semibold text-sky-300">
										CNCF Ambassador
									</h3>
									<p className="text-[10px] text-gray-400">
										Cloud Native Computing Foundation
									</p>
									<p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-sky-400">
										Verified Credential
									</p>
								</div>
							</article>
							<article className="flex items-center gap-3 rounded-xl border border-orange-400/20 bg-orange-950/40 p-3">
								<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gray-200">
									<Award
										aria-hidden="true"
										className="h-7 w-7 text-emerald-700"
										strokeWidth={1.8}
									/>
								</div>
								<div className="min-w-0">
									<h3 className="text-sm font-semibold text-orange-300">
										Certified Product Marketer
									</h3>
									<p className="text-[10px] text-gray-400">
										Pragmatic Institute
									</p>
									<p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-orange-400">
										Verified Credential
									</p>
								</div>
							</article>
						</div>
					</Reveal>
					<Reveal
						delay={120}
						className="mt-10 md:mt-14 flex flex-col gap-5 md:flex-row md:items-center md:gap-10"
					>
						<p className="shrink-0 font-mono text-xs uppercase tracking-[0.14em] text-gray-500 md:max-w-[170px]">
							Organisations <br /> I’ve worked and collaborated with
						</p>
						<div className="min-w-0 flex-1">
							<LogoMarquee />
						</div>
					</Reveal>
				</ViewContainer>
			</section>
			<YouTube />
			<WeMakeDevs />
			<Newsletter />
		</main>
	);
}
