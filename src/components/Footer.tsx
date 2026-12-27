import Image from "next/image";
import Link from "next/link";
import { logoTypeLight } from "@/assets";
import { FOOTER_LINKS } from "@/constants";
import { cn } from "@/lib/utils";
import type { FooterProps } from "@/types";
import { ViewContainer } from "./ui/view-container";

const FooterLinkIcon = ({ name }: { name: string }) => {
	switch (name) {
		case "YouTube":
			return (
				<svg
					viewBox="0 0 24 24"
					className="h-4 w-4 shrink-0 fill-current"
					aria-hidden="true"
				>
					<path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.6 3.6 12 3.6 12 3.6s-7.6 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.8.5 9.4.5 9.4.5s7.6 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4L16 12Z" />
				</svg>
			);
		case "Twitter":
			return (
				<svg
					viewBox="0 0 24 24"
					className="h-4 w-4 shrink-0 fill-current"
					aria-hidden="true"
				>
					<path d="M18.901 1.153h3.68l-8.04 9.19 9.456 12.504h-7.406l-5.8-7.584-6.634 7.584h-3.68l8.6-9.83L.996 1.153h7.594l5.243 6.932 6.068-6.932Zm-1.291 19.49h2.039L7.486 3.242H5.298L17.61 20.643Z" />
				</svg>
			);
		case "LinkedIn":
			return (
				<svg
					viewBox="0 0 24 24"
					className="h-4 w-4 shrink-0 fill-current"
					aria-hidden="true"
				>
					<circle cx="5.5" cy="5" r="2.25" />
					<path d="M3.5 9h4v12h-4zm6.5 0h3.8v1.65c.55-1 1.7-2.05 3.75-2.05 3.95 0 4.45 2.6 4.45 5.95V21h-4v-5.7c0-1.35-.03-3.1-1.9-3.1-1.9 0-2.2 1.48-2.2 3V21h-4z" />
				</svg>
			);
		case "Instagram":
			return (
				<svg
					viewBox="0 0 24 24"
					className="h-4 w-4 shrink-0"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.8"
					aria-hidden="true"
				>
					<rect x="3" y="3" width="18" height="18" rx="5" />
					<circle cx="12" cy="12" r="4" />
					<circle
						cx="17.5"
						cy="6.5"
						r="0.75"
						fill="currentColor"
						stroke="none"
					/>
				</svg>
			);
		case "GitHub":
			return (
				<svg
					viewBox="0 0 24 24"
					className="h-4 w-4 shrink-0 fill-current"
					aria-hidden="true"
				>
					<path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.845 2.805 1.325 3.495 1.005.105-.78.42-1.325.765-1.63-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12C24 5.37 18.63 0 12 0Z" />
				</svg>
			);
		case "Blog":
			return (
				<svg
					viewBox="0 0 24 24"
					className="h-4 w-4 shrink-0"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.8"
					strokeLinecap="round"
					strokeLinejoin="round"
					aria-hidden="true"
				>
					<path d="M6 3.75h8l4 4v12.5H6z" />
					<path d="M14 3.75v4h4M9 12h6M9 16h6" />
				</svg>
			);
		case "Credly":
			return (
				<svg
					viewBox="0 0 24 24"
					className="h-4 w-4 shrink-0"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.8"
					strokeLinecap="round"
					strokeLinejoin="round"
					aria-hidden="true"
				>
					<circle cx="12" cy="9" r="6.5" />
					<path d="m9.5 9 1.7 1.7L14.8 7M8.5 14.5 7.5 21l4.5-2.5 4.5 2.5-1-6.5" />
				</svg>
			);
		case "Website":
			return (
				<svg
					viewBox="0 0 24 24"
					className="h-4 w-4 shrink-0"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.8"
					strokeLinecap="round"
					strokeLinejoin="round"
					aria-hidden="true"
				>
					<circle cx="12" cy="12" r="9" />
					<path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
				</svg>
			);
		case "Discord":
			return (
				<svg
					viewBox="0 0 24 24"
					className="h-4 w-4 shrink-0"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.8"
					strokeLinecap="round"
					strokeLinejoin="round"
					aria-hidden="true"
				>
					<path d="M7.2 6.5h9.6a3 3 0 0 1 2.8 1.9l1.5 4a3 3 0 0 1-4.2 3.6l-2.1-1.2H9.2l-2.1 1.2a3 3 0 0 1-4.2-3.6l1.5-4a3 3 0 0 1 2.8-1.9Z" />
					<path d="M8.3 9.2v3.2M6.7 10.8h3.2" />
					<circle cx="16.3" cy="10.2" r=".8" />
					<circle cx="18.3" cy="12.4" r=".8" />
				</svg>
			);
		default:
			return null;
	}
};

const Footer = ({ className, ...props }: FooterProps) => {
	return (
		<footer
			className={cn(
				className,
				"pt-10 md:pt-12 lg:pt-14 pb-6 md:pb-8 lg:pb-10 bg-gray-900 text-gray-200",
			)}
			{...props}
		>
			<ViewContainer className="">
				<div className="flex justify-between items-start gap-14 md:gap-10 flex-col md:flex-row">
					<div className="">
						<Image
							src={logoTypeLight}
							alt="Kunal Kushwaha"
							className="w-40 md:w-48 lg:w-52"
						/>
						<Link
							href="mailto:abhaykumarhub@gmail.com"
							className="mt-4 flex w-fit items-center gap-2 text-gray-400 transition-colors duration-300 hover:text-white"
						>
							<svg
								viewBox="0 0 24 24"
								className="h-4 w-4 shrink-0 text-gray-500"
								fill="none"
								stroke="currentColor"
								strokeWidth="1.8"
								strokeLinecap="round"
								strokeLinejoin="round"
								aria-hidden="true"
							>
								<rect
									x="3"
									y="5"
									width="18"
									height="14"
									rx="2"
								/>
								<path d="m3 7 9 6 9-6" />
							</svg>
							abhaykumarhub@gmail.com
						</Link>
					</div>
					<div className="grid gap-5 grid-cols-2 md:grid-cols-3 w-full md:w-[70%] lg:w-[60%]">
						{FOOTER_LINKS.map((section, key) => (
							// biome-ignore lint/suspicious/noArrayIndexKey: static list that never reorders
							<div key={key} className="space-y-4">
								<h3 className="font-sans text-sm font-semibold uppercase tracking-wide text-white">
									{section.name}
								</h3>
								<ul className="space-y-3">
									{section.links.map((link, key) => (
										<li
											// biome-ignore lint/suspicious/noArrayIndexKey: static list that never reorders
											key={key}
											className="font-medium text-base"
										>
											<Link
												href={link.url}
												className="relative z-0 font-normal text-gray-400 transition-colors duration-300 hover:text-white before:absolute before:z-10 before:w-full before:h-[2px] before:bg-primary-500 before:-bottom-0.5 before:left-0 before:scale-x-0 hover:before:scale-x-100 before:transition-transform before:duration-300 before:origin-left"
												target={
													link.openInNewPage
														? "_blank"
														: ""
												}
												rel={
													link.openInNewPage
														? "noreferrer noopener"
														: ""
												}
											>
												<span className="mr-2 inline-flex align-middle text-gray-500">
													<FooterLinkIcon
														name={link.name}
													/>
												</span>
												{link.name}
											</Link>
											{link.isNew && (
												<p className="inline-block rounded-sm py-0.5 px-2 bg-primary-500 text-gray-900 text-xs font-medium ml-2">
													New
												</p>
											)}
										</li>
									))}
								</ul>
							</div>
						))}
					</div>
				</div>
				<div className="border-t border-white/10 pt-8 mt-12">
					<p className="text-gray-400 font-mono text-xs uppercase tracking-[0.12em]">
						© 2027 Abhay Kumar. All rights reserved.
					</p>
				</div>
			</ViewContainer>
		</footer>
	);
};

export default Footer;
