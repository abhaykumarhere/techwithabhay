import { ArrowUpRight, Mic } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { GeneralComponent } from "@/types";
import { buttonVariants } from "./ui/button";
import { Reveal } from "./ui/reveal";
import { SectionLabel } from "./ui/section-label";
import { ViewContainer } from "./ui/view-container";

const TALKS_URL = "/talks";

const Talks = ({ className, ...props }: GeneralComponent) => {
	return (
		<section
			id="talks"
			className={cn(className, "py-8 md:py-12")}
			{...props}
		>
			<ViewContainer>
				<Reveal className="relative isolate overflow-hidden rounded-xl border border-primary-500/25 bg-white">
					<div className="grid md:grid-cols-[minmax(0,1fr)_260px]">
						<div className="px-6 py-9 md:px-12 md:py-14 lg:px-14">
							<SectionLabel index="02" className="text-gray-600">
								Talks
							</SectionLabel>
							<h2 className="mt-5 font-display text-[40px] leading-[1.05] font-normal tracking-[-0.01em] md:mt-7 md:text-[52px]">
								Talks &amp; speaking
							</h2>
							<p className="mt-4 text-lg leading-relaxed text-gray-600 md:mt-5">
								Explore my speaker profile and talks on cloud
								native, DevOps, open source, and AI
								infrastructure.
							</p>
							<div className="mt-8 flex flex-col gap-3 sm:flex-row">
								<Link
									href={TALKS_URL}
									className={cn(
										buttonVariants({
											variant: "default",
											size: "lg",
										}),
									)}
								>
									View my talks
								</Link>
								<Link
									href={TALKS_URL}
									className={cn(
										buttonVariants({
											variant: "outline",
											size: "lg",
										}),
										"group",
									)}
								>
									Explore sessions{" "}
									<ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
								</Link>
							</div>
						</div>
						<Link
							href={TALKS_URL}
							aria-label="Explore Abhay Kumar's talks"
							className="group relative hidden min-h-[320px] flex-col items-center justify-center overflow-hidden border-l border-primary-500/20 bg-primary-500/[0.06] p-8 text-center transition-colors duration-300 hover:bg-primary-500/10 md:flex"
						>
							<div
								aria-hidden
								className="pattern-grid absolute inset-0 -z-10 text-primary-500/20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
							/>
							<span className="flex h-24 w-24 items-center justify-center rounded-full border border-primary-500/35 bg-primary-500/10 text-primary-500">
								<Mic className="h-10 w-10" />
							</span>
							<span className="mt-6 font-mono text-xs uppercase tracking-[0.14em] text-gray-500">
								On stage
							</span>
							<ArrowUpRight className="absolute right-6 top-6 h-5 w-5 text-primary-500 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
						</Link>
					</div>
				</Reveal>
			</ViewContainer>
		</section>
	);
};

export default Talks;
