import Image, { type StaticImageData } from "next/image";
import {
	awsLogo,
	cncfLogo,
	dockerLogo,
	githubLogo,
	grafanaLogo,
	jenkinsLogo,
	kubernetesLogo,
	prometheusLogo,
} from "@/assets/logos";

/** Scale evens out the optical weight of marks with different proportions. */
const logos: { name: string; img: StaticImageData; scale: number }[] = [
	{ name: "GitHub", img: githubLogo, scale: 0.9 },
	{ name: "AWS", img: awsLogo, scale: 0.55 },
	{ name: "CNCF", img: cncfLogo, scale: 1 },
	{ name: "Docker", img: dockerLogo, scale: 1 },
	{ name: "Kubernetes", img: kubernetesLogo, scale: 1 },
	{ name: "Jenkins", img: jenkinsLogo, scale: 1 },
	{ name: "Grafana", img: grafanaLogo, scale: 1 },
	{ name: "Prometheus", img: prometheusLogo, scale: 1 },
];

const OrganizationLogos = () => {
	return (
		<div className="group mask-fade-x overflow-hidden">
			<div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none">
				{[0, 1].map(copy => (
					<ul
						key={copy}
						aria-hidden={copy === 1}
						className="flex shrink-0 items-center gap-8 pr-8 motion-reduce:grid motion-reduce:w-full motion-reduce:grid-cols-2 motion-reduce:gap-x-4 motion-reduce:gap-y-6 sm:gap-12 sm:pr-12 sm:motion-reduce:grid-cols-4 sm:motion-reduce:gap-x-8"
					>
						{logos.map(logo => (
							<li
								key={logo.name}
								className="flex h-14 w-32 shrink-0 items-center justify-center transition-transform duration-300 hover:scale-105 sm:w-40"
							>
								<Image
									src={logo.img}
									alt={copy === 0 ? logo.name : ""}
									sizes="(max-width: 640px) 128px, 160px"
									className="h-10 w-28 object-contain sm:h-14 sm:w-40"
									style={{
										transform: `scale(${logo.scale})`,
									}}
								/>
							</li>
						))}
					</ul>
				))}
			</div>
		</div>
	);
};

export default OrganizationLogos;
