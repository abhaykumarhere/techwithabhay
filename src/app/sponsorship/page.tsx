import type { Metadata } from "next";
import Partners from "@/components/Partners";
import Sponsorships from "@/components/Sponsorships";

export const metadata: Metadata = {
	title: "Sponsorship | Abhay Kumar",
	description:
		"Sponsorship opportunities and partner testimonials from collaborations with the developer community.",
};

export default function SponsorshipPage() {
	return (
		<main>
			<Sponsorships />
			<Partners />
		</main>
	);
}
