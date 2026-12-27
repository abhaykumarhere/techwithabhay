import { Code2 } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type {
	GeneralComponentWithChild,
	HeaderCtaProps,
	HeaderDescriptionProps,
	HeaderImageProps,
	HeaderProps,
	HeaderTitleProps,
} from "@/types";
import { ViewContainer } from "./ui/view-container";

const Header = ({ className, children, ...props }: HeaderProps) => {
	return (
		<header
			className={cn(className, "pt-8 pb-12 md:pt-14 md:pb-16 lg:py-20")}
			{...props}
		>
			<ViewContainer className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-center lg:gap-16 xl:gap-20">
				{children}
			</ViewContainer>
		</header>
	);
};

/** The text column of the header. */
const HeaderContent = ({
	className,
	children,
	...props
}: GeneralComponentWithChild) => {
	return (
		<div className={cn("flex flex-col", className)} {...props}>
			{children}
		</div>
	);
};

const HeaderEyebrow = ({
	className,
	children,
	...props
}: GeneralComponentWithChild) => {
	return (
		<p
			className={cn(
				className,
				"mb-5 md:mb-7 flex items-center gap-3 font-mono text-[11px] md:text-xs uppercase tracking-[0.14em] text-gray-600 animate-fade-up",
			)}
			{...props}
		>
			<span className="h-px w-8 shrink-0 bg-primary-500" aria-hidden />
			{children}
		</p>
	);
};

const HeaderTitle = ({ className, children, ...props }: HeaderTitleProps) => {
	return (
		<h1
			className={cn(
				className,
				"font-display font-normal text-gray-900 text-balance max-[360px]:text-[34px] text-[38px] leading-[1.08] md:text-[52px] xl:text-[60px] tracking-[-0.01em] animate-fade-up [animation-delay:80ms]",
			)}
			{...props}
		>
			{children}
		</h1>
	);
};

/** An emphasised word in the title, set in italic. */
const HeaderAccent = ({ children }: { children: React.ReactNode }) => {
	return <em className="italic">{children}</em>;
};

const HeaderDescription = ({
	className,
	children,
	...props
}: HeaderDescriptionProps) => {
	return (
		<p
			className={cn(
				className,
				"text-base lg:text-lg leading-relaxed lg:leading-relaxed text-gray-600 mt-6 md:mt-8 max-w-[640px] animate-fade-up [animation-delay:160ms]",
			)}
			{...props}
		>
			{children}
		</p>
	);
};

const HeaderCta = ({ className, children, ...props }: HeaderCtaProps) => {
	return (
		<div
			className={cn(
				className,
				"flex gap-3 flex-col-reverse sm:flex-row mt-8 md:mt-10 animate-fade-up [animation-delay:240ms]",
			)}
			{...props}
		>
			{children}
		</div>
	);
};

const HeaderImage = ({
	className,
	src,
	alt,
	children,
	...props
}: HeaderImageProps) => {
	return (
		<figure
			className={cn(
				className,
				"relative order-first mx-auto w-full max-w-[280px] animate-fade-up [animation-delay:120ms] lg:order-none lg:mx-0 lg:justify-self-center",
			)}
			{...props}
		>
			<div
				aria-hidden="true"
				className="mx-auto h-12 w-px bg-gradient-to-b from-transparent via-gray-500/70 to-gray-500/70"
			/>
			<div
				aria-hidden="true"
				className="relative z-10 mx-auto -mb-px h-4 w-10 rounded-t-md border border-b-0 border-gray-900/30 bg-background"
			/>
			<div className="profile-badge overflow-hidden rounded-xl border border-gray-900/20 bg-background shadow-xl">
				<div className="flex h-10 items-center justify-between gap-2 border-b border-gray-900/15 px-3">
					<span className="font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-gray-900">
						ABHAYKUMAR
					</span>
					<span className="rounded-sm border border-green-500/40 bg-green-500/10 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-wide text-green-500">
						Engineer
					</span>
					<Code2
						aria-hidden="true"
						className="h-4 w-4 shrink-0 text-green-500"
					/>
				</div>
				<div className="relative aspect-square">
					<Image
						src={src}
						alt={alt}
						fill
						sizes="280px"
						priority
						className="object-cover object-[center_35%]"
					/>
					<div
						aria-hidden="true"
						className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/35 to-transparent"
					/>
				</div>
				<div className="border-t border-gray-900/15 px-4 py-3">
					{children}
				</div>
				<div className="border-t border-gray-900/15 px-4 py-3 font-mono text-[9px] uppercase tracking-[0.12em] text-gray-500">
					Cloud / DevOps / Open Source @ CNCF
				</div>
				<div className="flex items-center justify-between border-t border-gray-900/15 px-4 py-2.5">
					<span className="font-mono text-[9px] uppercase tracking-[0.14em] text-green-500">
						AK-001
					</span>
					<svg
						viewBox="0 0 64 20"
						className="h-5 w-16 text-gray-500"
						fill="none"
						stroke="currentColor"
						strokeWidth="1.5"
						aria-hidden="true"
					>
						<path d="M2 1v18M6 1v18M9 1v18M15 1v18M19 1v18M24 1v18M28 1v18M31 1v18M37 1v18M42 1v18M46 1v18M51 1v18M55 1v18M60 1v18" />
					</svg>
				</div>
			</div>
		</figure>
	);
};

export {
	Header,
	HeaderAccent,
	HeaderContent,
	HeaderCta,
	HeaderDescription,
	HeaderEyebrow,
	HeaderImage,
	HeaderTitle,
};
