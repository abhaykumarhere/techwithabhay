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
		<ul className="grid grid-cols-2 items-center gap-x-4 gap-y-6 sm:grid-cols-4 sm:gap-x-8 sm:gap-y-8">
			{logos.map(logo => (
				<li
					key={logo.name}
					className="flex min-h-14 items-center justify-center transition-transform duration-300 hover:scale-105"
				>
					<Image
						src={logo.img}
						alt={logo.name}
						sizes="(max-width: 640px) 112px, 128px"
						className="h-10 w-28 object-contain md:h-12 md:w-32"
						style={{
							transform: `scale(${logo.scale})`,
						}}
					/>
				</li>
			))}
		</ul>
	);
};

export default OrganizationLogos;
