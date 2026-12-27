import { ImageResponse } from "next/og";

export const alt = "Abhay Kumar - Cloud & DevOps Engineer";
export const size = {
	width: 1200,
	height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
	return new ImageResponse(
		<div
			style={{
				width: "100%",
				height: "100%",
				display: "flex",
				flexDirection: "column",
				justifyContent: "space-between",
				padding: 72,
				backgroundColor: "#0a0a0c",
				color: "#f5f5f5",
				fontFamily: "Arial, sans-serif",
			}}
		>
			<div
				style={{
					display: "flex",
					alignItems: "center",
					gap: 16,
					color: "#a3a3a3",
					fontSize: 24,
					letterSpacing: 5,
					textTransform: "uppercase",
				}}
			>
				<span
					style={{
						width: 10,
						height: 10,
						borderRadius: 999,
						backgroundColor: "#ff6b00",
					}}
				/>
				Cloud & DevOps Engineer
			</div>
			<div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
				<div
					style={{
						fontSize: 88,
						fontWeight: 700,
						letterSpacing: -4,
					}}
				>
					Abhay Kumar
				</div>
				<div style={{ color: "#ff6b00", fontSize: 34 }}>
					Cloud Native | AI Infrastructure | Developer Relations
				</div>
			</div>
			<div
				style={{
					width: "100%",
					height: 1,
					backgroundColor: "#34343a",
				}}
			/>
		</div>,
		size,
	);
}
