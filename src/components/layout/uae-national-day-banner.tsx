"use client";

import { useEffect, useState } from "react";

import { IconX } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import { UaeFlag } from "@/assets/icons/uae-flag";

export default function UaeNationalDayBanner() {
	const t = useTranslations("uaeNationalDay");
	const [isVisible, setIsVisible] = useState<boolean>(false);

	useEffect(() => {
		try {
			const isDismissed = sessionStorage.getItem(
				"uae_national_day_banner_dismissed"
			);
			if (!isDismissed) {
				setIsVisible(true);
			}
		} catch {
			setIsVisible(true);
		}
	}, []);

	const handleDismiss = () => {
		setIsVisible(false);
		try {
			sessionStorage.setItem("uae_national_day_banner_dismissed", "true");
		} catch {
			// ignore storage errors
		}
	};

	if (!isVisible) {
		return null;
	}

	return (
		<aside
			aria-label="UAE National Day Announcement"
			className="relative z-50 w-full bg-[#0f141a] text-neutral-100 shadow-xs transition-all duration-300 ease-in-out"
		>
			{/* UAE flag color bar */}
			<div className="grid h-[2px] w-full grid-cols-4">
				<div className="bg-[#EF3340]" />
				<div className="bg-[#00732F]" />
				<div className="bg-white" />
				<div className="bg-neutral-800" />
			</div>

			<div className="container relative flex min-h-9 items-center justify-between gap-3 px-4 py-1.5 sm:py-2">
				{/* Empty spacer on the left to perfectly center the message on desktop */}
				<div className="hidden w-7 sm:block" />

				{/* Center content */}
				<div className="flex flex-1 items-center justify-center gap-2 text-center sm:gap-3">
					<UaeFlag className="h-3.5 w-5 shrink-0 shadow-xs" />
					<span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-medium text-[10px] text-emerald-300 uppercase tracking-wider sm:text-[11px]">
						{t("badge")}
					</span>
					<p className="flex flex-wrap items-center justify-center gap-1.5 font-medium text-xs sm:text-sm">
						<span className="font-semibold text-black">{t("title")}</span>
						<span className="hidden text-neutral-400 md:inline">
							• {t("subtitle")}
						</span>
					</p>
				</div>

				{/* Dismiss button */}
				<button
					aria-label={t("dismiss")}
					className="flex size-6 shrink-0 items-center justify-center rounded-sm text-neutral-400 transition-colors hover:bg-white/10 hover:text-white"
					onClick={handleDismiss}
					type="button"
				>
					<IconX className="size-3.5" />
				</button>
			</div>
		</aside>
	);
}
