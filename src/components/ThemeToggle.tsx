"use client"

import { animate } from "animejs"
import { useEffect, useRef } from "react"

function SunIcon() {
	return (
		<svg
			className="h-6 w-6"
			aria-hidden="true"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.8"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<circle cx="12" cy="12" r="4" />
			<path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
		</svg>
	)
}

function MoonIcon() {
	return (
		<svg
			className="h-6 w-6"
			aria-hidden="true"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.8"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
		</svg>
	)
}

const LIGHT_BG = "#F3F6FA"
const DARK_BG = "#171E27"

export default function ThemeToggle() {
	const wipeRef = useRef<HTMLDivElement>(null)
	const animationsRef = useRef<ReturnType<typeof animate>[]>([])
	const timeoutRef = useRef<number | null>(null)

	const applyTheme = (next: boolean) => {
		document.documentElement.classList.toggle("dark", next)
		try {
			localStorage.setItem("theme", next ? "dark" : "light")
		} catch {
			// ignore storage errors
		}
	}

	const hideWipe = () => {
		if (timeoutRef.current !== null) {
			window.clearTimeout(timeoutRef.current)
			timeoutRef.current = null
		}
		const overlay = wipeRef.current
		if (overlay) {
			overlay.style.opacity = "0"
			overlay.style.visibility = "hidden"
		}
	}

	useEffect(() => {
		return () => {
			for (const anim of animationsRef.current) anim.cancel()
			animationsRef.current = []
			if (timeoutRef.current !== null) {
				window.clearTimeout(timeoutRef.current)
				timeoutRef.current = null
			}
		}
	}, [])

	const toggle = () => {
		const root = document.documentElement
		const next = !root.classList.contains("dark")
		const overlay = wipeRef.current

		// Apply immediately so the theme never depends on an animation callback.
		applyTheme(next)
		if (!overlay) return

		for (const anim of animationsRef.current) anim.cancel()
		animationsRef.current = []
		if (timeoutRef.current !== null) {
			window.clearTimeout(timeoutRef.current)
			timeoutRef.current = null
		}

		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			hideWipe()
			return
		}

		// Reveal the new theme by fading out a sheet of the previous background.
		overlay.style.transition = "none"
		overlay.style.background = next ? LIGHT_BG : DARK_BG
		overlay.style.visibility = "visible"
		overlay.style.opacity = "1"

		const anim = animate(overlay, {
			opacity: 0,
			duration: 520,
			ease: "outQuad",
			onComplete: () => {
				overlay.style.visibility = "hidden"
				overlay.style.opacity = "0"
				if (timeoutRef.current !== null) {
					window.clearTimeout(timeoutRef.current)
					timeoutRef.current = null
				}
			},
		})
		animationsRef.current = [anim]

		// Fallback in case the animation never completes (e.g. background tab).
		timeoutRef.current = window.setTimeout(() => {
			overlay.style.visibility = "hidden"
			overlay.style.opacity = "0"
			timeoutRef.current = null
		}, 900)
	}

	return (
		<button
			type="button"
			onClick={toggle}
			aria-label="Toggle color theme"
			className="group relative flex flex-col items-center"
		>
			<span
				className="pointer-events-none absolute bottom-full left-1/2 mb-3 hidden
					-translate-x-1/2 scale-90 rounded-xl bg-[#171E27] px-3 py-1.5
					text-xs font-medium whitespace-nowrap text-white opacity-0 shadow-lg
					transition-all duration-200 group-hover:scale-100
					group-hover:opacity-100 group-focus-visible:scale-100
					group-focus-visible:opacity-100 sm:block"
			>
				<span className="dark:hidden">Dark</span>
				<span className="hidden dark:inline">Light</span>
				<span
					className="absolute top-full left-1/2 -translate-x-1/2 border-4
						border-transparent border-t-[#171E27]"
				/>
			</span>
			<span
				className="flex h-12 w-12 items-center justify-center rounded-xl
					text-sky-blue transition-all duration-200 hover:bg-nav-hover-bg
					dark:bg-nav-active-bg dark:hover:bg-nav-hover-bg"
			>
				<span className="block dark:hidden">
					<SunIcon />
				</span>
				<span className="hidden dark:block">
					<MoonIcon />
				</span>
			</span>
			{/* Theme wipe overlay */}
			<div
				ref={wipeRef}
				data-theme-wipe="true"
				aria-hidden="true"
				className="pointer-events-none fixed inset-0 z-[100] opacity-0 invisible"
			/>
		</button>
	)
}
