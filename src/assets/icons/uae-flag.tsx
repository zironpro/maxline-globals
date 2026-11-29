import type { SVGProps } from "react";

export const UaeFlag = ({ className, ...props }: SVGProps<SVGSVGElement>) => {
	return (
		<svg
			aria-hidden="true"
			className={className}
			fill="none"
			height="16"
			viewBox="0 0 24 16"
			width="24"
			xmlns="http://www.w3.org/2000/svg"
			{...props}
		>
			<g clipPath="url(#uae-flag-clip)">
				{/* Top horizontal band - Green */}
				<rect fill="#00732F" height="5.334" width="18" x="6" y="0" />
				{/* Middle horizontal band - White */}
				<rect fill="#FFFFFF" height="5.334" width="18" x="6" y="5.333" />
				{/* Bottom horizontal band - Black */}
				<rect fill="#111111" height="5.334" width="18" x="6" y="10.666" />
				{/* Hoist vertical band - Red */}
				<rect fill="#EF3340" height="16" width="6" x="0" y="0" />
			</g>
			{/* Subtle inner border for contrast on white/dark backgrounds */}
			<rect
				fill="none"
				height="15"
				rx="1.5"
				stroke="currentColor"
				strokeOpacity="0.18"
				strokeWidth="1"
				width="23"
				x="0.5"
				y="0.5"
			/>
			<defs>
				<clipPath id="uae-flag-clip">
					<rect height="16" rx="2" width="24" x="0" y="0" />
				</clipPath>
			</defs>
		</svg>
	);
};
