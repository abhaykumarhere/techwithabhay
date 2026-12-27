import type { Metadata } from "next";
import TalksTimeline from "@/components/TalksTimeline";

export const metadata: Metadata = {
	title: "Talks | Abhay Kumar",
	description:
		"Speaking topics on cloud native, DevOps, open source, and infrastructure.",
};

export default function TalksPage() {
	return (
		<main>
			<TalksTimeline />
		</main>
	);
}
