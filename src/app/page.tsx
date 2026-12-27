import { ArrowUpRight, Check, X } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { header } from "@/assets";
import {
	awsCommunityBuilderBadge,
	cncfAmbassadorBadge,
	dockerCaptainBadge,
	githubStarBadge,
	grafanaChampionBadge,
	hashicorpAmbassadorBadge,
} from "@/assets/logos";
import {
	Header,
	HeaderContent,
	HeaderCta,
	HeaderDescription,
	HeaderEyebrow,
	HeaderImage,
	HeaderTitle,
} from "@/components/Header";
import OrganizationLogos from "@/components/OrganizationLogos";
import { buttonVariants } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { ViewContainer } from "@/components/ui/view-container";
import { COLLAB_URL } from "@/constants";
import { cn } from "@/lib/utils";

const credentials: {
	name: string;
	organization: string;
	status: string;
	image: StaticImageData;
	cardStyle: string;
	accentStyle: string;
}[] = [
	{
		name: "AWS Community Builder",
		organization: "Amazon Web Services",
		status: "Verified Credential",
		image: awsCommunityBuilderBadge,
		cardStyle: "border-amber-400/20 bg-amber-950/30",
		accentStyle: "text-amber-300",
	},
	{
		name: "CNCF Ambassador",
		organization: "Cloud Native Computing Foundation",
		status: "Working toward",
		image: cncfAmbassadorBadge,
		cardStyle: "border-blue-400/20 bg-blue-950/40",
		accentStyle: "text-sky-300",
	},
	{
		name: "Docker Captain",
		organization: "Docker",
		status: "Working toward",
		image: dockerCaptainBadge,
		cardStyle: "border-cyan-400/20 bg-cyan-950/30",
		accentStyle: "text-cyan-300",
	},
	{
		name: "HashiCorp Ambassador",
		organization: "HashiCorp, an IBM company",
		status: "Working toward",
		image: hashicorpAmbassadorBadge,
		cardStyle: "border-violet-400/20 bg-violet-950/30",
		accentStyle: "text-violet-300",
	},
	{
		name: "Grafana Champion",
		organization: "Grafana Labs",
		status: "Working toward",
		image: grafanaChampionBadge,
		cardStyle: "border-orange-400/20 bg-orange-950/30",
		accentStyle: "text-orange-300",
	},
	{
		name: "GitHub Star",
		organization: "GitHub",
		status: "Working toward",
		image: githubStarBadge,
		cardStyle: "border-gray-900/20 bg-black/20",
		accentStyle: "text-gray-200",
	},
];

export default function Home() {
	return (
		<main>
			<Header>
				<HeaderContent className="lg:translate-x-8">
					<HeaderEyebrow>Cloud & DevOps Engineer</HeaderEyebrow>
					<HeaderTitle>
						Cloud Native, AI Infrastructure &amp; Developer
						Relations.
					</HeaderTitle>
					<HeaderDescription className="text-gray-400">
						I work across{" "}
						<span className="font-medium text-gray-900">
							Cloud, DevOps, and Cloud Native technologies
						</span>
						, with hands-on experience in building cloud
						infrastructure, automating application delivery, and
						deploying containerized workloads. My work extends into{" "}
						<span className="font-medium text-gray-900">
							AI Infrastructure and LLMOps
						</span>
						, including model serving and GPU-based inference,
						autoscaling, and intelligent operational automation. I
						focus on solving infrastructure challenges,
						understanding system behaviour, and building{" "}
						<span className="font-medium text-gray-900">
							scalable, reliable, secure, and maintainable systems
						</span>
						.
					</HeaderDescription>
					<HeaderCta>
						<Link
							href="/blog"
							className={cn(
								buttonVariants({
									variant: "default",
									size: "lg",
								}),
								"h-[42px] w-[175px] rounded border border-[#5e2b0e] bg-[#21130a] px-4 font-sans text-xs font-bold uppercase tracking-[0.1em] text-white hover:bg-[#2a170b]",
							)}
						>
							Read the blog
						</Link>
						<Link
							href={COLLAB_URL}
							target="_blank"
							rel="noreferrer noopener"
							className={cn(
								buttonVariants({
									variant: "outline",
									size: "lg",
								}),
								"group h-[42px] w-[175px] rounded border-[#3b3b42] bg-[#0a0a0c] px-4 font-sans text-xs font-bold uppercase tracking-[0.1em] text-white hover:border-[#55555e] hover:bg-[#151518]",
							)}
						>
							Work with me
							<ArrowUpRight
								aria-hidden="true"
								className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
							/>
						</Link>
					</HeaderCta>
				</HeaderContent>
				<HeaderImage src={header} alt="Abhay Kumar">
					<span className="block font-sans text-xl font-bold leading-none text-gray-900">
						Abhay Kumar
					</span>
					<span className="mt-2 block font-mono text-[9px] uppercase tracking-[0.14em] text-gray-500">
						Cloud & DevOps Engineer
					</span>
				</HeaderImage>
			</Header>
			<section
				aria-label="Credentials and organizations"
				className="pt-8 pb-14 md:pt-10 md:pb-20 lg:pt-7"
			>
				<ViewContainer>
					<Reveal>
						<div className="mx-auto grid max-w-[1120px] gap-4 sm:grid-cols-2 xl:grid-cols-3">
							{credentials.map(credential => (
								<Link
									key={credential.name}
									href="https://www.credly.com/users/abhaykumarhere"
									target="_blank"
									rel="noreferrer noopener"
									className="group block rounded-xl transition-[transform,box-shadow] duration-300 motion-safe:hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-500"
								>
									<article
										className={cn(
											"flex min-h-20 items-center gap-3 rounded-xl border p-3 md:gap-4",
											credential.cardStyle,
										)}
									>
										<div
											className={cn(
												"relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-white md:h-16 md:w-16",
												credential.name ===
													"GitHub Star" &&
													"ring-1 ring-gray-900/10",
											)}
										>
											<Image
												src={credential.image}
												alt=""
												fill
												sizes="64px"
												className={
													credential.name ===
													"GitHub Star"
														? "scale-105 object-contain"
														: "object-contain p-1"
												}
											/>
										</div>
										<div className="min-w-0">
											<h3
												className={cn(
													"font-sans text-[13px] leading-snug font-semibold md:text-[15px]",
													credential.accentStyle,
												)}
											>
												{credential.name}
											</h3>
											<p className="text-xs text-gray-400">
												{credential.organization}
											</p>
											<p
												className={cn(
													"mt-1 inline-flex items-center gap-1 font-mono uppercase tracking-[0.14em] text-white transition-colors duration-200",
													credential.status ===
														"Verified Credential"
														? "text-[10px] group-hover:text-green-400 group-focus-visible:text-green-400"
														: "text-[11px] group-hover:text-orange-400 group-focus-visible:text-orange-400",
												)}
											>
												{credential.status}
												{credential.status ===
												"Verified Credential" ? (
													<Check
														aria-hidden="true"
														className="h-3 w-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
													/>
												) : (
													<X
														aria-hidden="true"
														className="h-3 w-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
													/>
												)}
											</p>
										</div>
									</article>
								</Link>
							))}
						</div>
					</Reveal>
					<Reveal delay={120} className="mt-10 md:mt-14">
						<h2 className="mb-6 text-center font-mono text-[11px] leading-tight font-normal tracking-[0.16em] text-gray-500 uppercase md:mb-8">
							ORGANISATIONS I’VE WORKED AND COLLABORATED WITH
						</h2>
						<OrganizationLogos />
					</Reveal>
				</ViewContainer>
			</section>
		</main>
	);
}
