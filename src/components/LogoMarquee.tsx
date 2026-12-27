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

/**
 * Every logo is drawn at the same width; `scale` evens out the optical weight
 * of marks with different proportions (a square mark reads heavier than a
 * long wordmark). Biggest names first, since they are read before the strip
 * has moved.
 */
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

const LogoMarquee = () => {
	return (
		<div className="group mask-fade-x overflow-hidden">
			<div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
				{[0, 1].map(copy => (
					<ul
						key={copy}
						aria-hidden={copy === 1}
						className="flex shrink-0 items-center"
					>
						{logos.map(logo => (
							<li
								key={logo.name}
								className="mx-6 flex h-10 items-center transition-transform duration-300 hover:scale-110 md:mx-8"
							>
								<Image
									src={logo.img}
									alt={copy === 0 ? logo.name : ""}
									sizes="112px"
									className="w-24 transition duration-300 md:w-28"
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

export default LogoMarquee;
