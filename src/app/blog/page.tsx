import type { Metadata } from "next";
import Blogs from "@/components/Blogs";
import Newsletter from "@/components/Newsletter";

export const metadata: Metadata = {
	title: "Blog | Abhay Kumar",
	description:
		"Articles and insights on cloud native, DevOps, open source, and AI infrastructure.",
};

export default function BlogPage() {
	return (
		<main>
			<Blogs />
			<Newsletter />
		</main>
	);
}
