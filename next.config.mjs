/** @type {import('next').NextConfig} */
const nextConfig = {
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "cdn.hashnode.com",
				pathname: "/uploads/covers/**",
				search: "",
			},
			{
				protocol: "https",
				hostname: "cdn.hashnode.com",
				pathname: "/res/hashnode/image/upload/**",
				search: "",
			},
		],
	},
	async redirects() {
		return [
			{ source: "/courses", destination: "/", permanent: true },
			{ source: "/courses/:slug*", destination: "/", permanent: true },
		];
	},
	async rewrites() {
		return [
			{
				source: "/blog",
				destination: "https://techwithkunal-blog.vercel.app/blog",
			},
			{
				source: "/blog/:path*",
				destination:
					"https://techwithkunal-blog.vercel.app/blog/:path*",
			},
		];
	},
};

export default nextConfig;
