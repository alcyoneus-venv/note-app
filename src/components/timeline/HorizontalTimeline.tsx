"use client"

import { animate, type JSAnimation, stagger, svg } from "animejs"
import { motion } from "motion/react"
import { type PointerEvent, type RefObject, useEffect, useRef } from "react"
import { cn } from "@/lib/utils"
import TimelineCapsule, { type CapsuleTone } from "./TimelineCapsule"
import { TIMELINE_DATA, type TimelineStep } from "./timelineData"

const AXIS_Y = 260
const TRACK_H = 560
const CONTENT_GAP = 56
const BOTTOM_GAP = 84
const NODE_RADIUS = 32
const LABEL_OFFSET = 12
const LABEL_HEIGHT = 16

const TOP_THREAD_TOP = AXIS_Y - CONTENT_GAP
const TOP_THREAD_HEIGHT = CONTENT_GAP - NODE_RADIUS
const BOTTOM_THREAD_TOP = AXIS_Y + NODE_RADIUS + LABEL_OFFSET + LABEL_HEIGHT
const BOTTOM_THREAD_HEIGHT =
	BOTTOM_GAP - NODE_RADIUS - LABEL_OFFSET - LABEL_HEIGHT

const BRAID_A =
	"M0 32 C 30 10 70 10 100 32 S 170 54 200 32 S 270 10 300 32 " +
	"S 370 54 400 32 S 470 10 500 32 S 570 54 600 32 S 670 10 700 32 " +
	"S 770 54 800 32 S 870 10 900 32 S 970 54 1000 32 S 1070 10 1100 32 " +
	"S 1170 54 1200 32"
const BRAID_B =
	"M0 32 C 30 54 70 54 100 32 S 170 10 200 32 S 270 54 300 32 " +
	"S 370 10 400 32 S 470 54 500 32 S 570 10 600 32 S 670 54 700 32 " +
	"S 770 10 800 32 S 870 54 900 32 S 970 10 1000 32 S 1070 54 1100 32 " +
	"S 1170 10 1200 32"

function LoomBraid() {
	return (
		<svg
			className="block h-full w-full overflow-visible"
			viewBox="0 0 1200 64"
			preserveAspectRatio="none"
			fill="none"
			aria-hidden="true"
		>
			<defs>
				<linearGradient id="loom-braid-a" x1="0" y1="0" x2="1" y2="0">
					<stop offset="0%" stopColor="var(--loom-gold-deep)" />
					<stop offset="35%" stopColor="var(--loom-gold)" />
					<stop offset="65%" stopColor="var(--loom-gold-light)" />
					<stop offset="100%" stopColor="var(--loom-gold)" />
				</linearGradient>
				<linearGradient id="loom-braid-b" x1="0" y1="0" x2="1" y2="0">
					<stop offset="0%" stopColor="var(--loom-gold)" />
					<stop offset="50%" stopColor="var(--loom-gold-light)" />
					<stop offset="100%" stopColor="var(--loom-gold-deep)" />
				</linearGradient>
			</defs>
			{/* Ambient golden aura behind the braid */}
			<path
				data-loom-path
				data-loom-aura
				d={BRAID_A}
				stroke="var(--loom-aura)"
				strokeWidth="14"
				strokeLinecap="round"
				opacity="0.2"
				pathLength={1000}
				strokeDasharray="0 1000"
			/>
			<path
				data-loom-path
				data-loom-aura
				d={BRAID_B}
				stroke="var(--loom-aura)"
				strokeWidth="14"
				strokeLinecap="round"
				opacity="0.15"
				pathLength={1000}
				strokeDasharray="0 1000"
			/>
			{/* Interwoven strands */}
			<path
				data-loom-path
				d={BRAID_A}
				stroke="url(#loom-braid-a)"
				strokeWidth="6.5"
				strokeLinecap="round"
				pathLength={1000}
				strokeDasharray="0 1000"
			/>
			<path
				data-loom-path
				d={BRAID_B}
				stroke="url(#loom-braid-b)"
				strokeWidth="6.5"
				strokeLinecap="round"
				pathLength={1000}
				strokeDasharray="0 1000"
			/>
			{/* Bright central fiber */}
			<path
				data-loom-path
				data-loom-fiber="true"
				d="M0 32 H1200"
				stroke="var(--loom-gold-light)"
				strokeWidth="1.4"
				strokeLinecap="round"
				opacity="0.8"
				pathLength={1000}
				strokeDasharray="0 1000"
			/>
			{/* Idle glints that travel along each braided strand */}
			<path
				data-loom-glint
				d={BRAID_A}
				stroke="var(--loom-gold-light)"
				strokeWidth="2.6"
				strokeLinecap="round"
				pathLength={1000}
				strokeDasharray="18 982"
				strokeDashoffset="0"
				style={{ opacity: 0 }}
			/>
			<path
				data-loom-glint
				d={BRAID_B}
				stroke="var(--loom-gold-light)"
				strokeWidth="2.6"
				strokeLinecap="round"
				pathLength={1000}
				strokeDasharray="18 982"
				strokeDashoffset="0"
				style={{ opacity: 0 }}
			/>
		</svg>
	)
}

function BranchFork({ variant }: { variant: "top" | "bottom" }) {
	const isTop = variant === "top"
	const top = isTop ? TOP_THREAD_TOP : BOTTOM_THREAD_TOP
	const height = isTop ? TOP_THREAD_HEIGHT : BOTTOM_THREAD_HEIGHT
	const leftPath = isTop
		? "M24 24 C24 15 14 12 5 0"
		: "M24 0 C24 9 14 12 5 24"
	const rightPath = isTop
		? "M24 24 C24 15 34 12 43 0"
		: "M24 0 C24 9 34 12 43 24"

	return (
		<svg
			aria-hidden="true"
			className="pointer-events-none absolute overflow-visible"
			viewBox="0 0 48 24"
			preserveAspectRatio="none"
			fill="none"
			style={{ left: "calc(50% - 24px)", top, width: 48, height }}
		>
			<path
				data-loom-path
				data-loom-branch
				d={leftPath}
				stroke="var(--loom-gold)"
				strokeWidth="2.1"
				strokeLinecap="round"
				pathLength={1000}
				strokeDasharray="0 1000"
			/>
			<path
				data-loom-path
				data-loom-branch
				d={rightPath}
				stroke="var(--loom-gold-light)"
				strokeWidth="2.1"
				strokeLinecap="round"
				pathLength={1000}
				strokeDasharray="0 1000"
			/>
		</svg>
	)
}

function MobileBranchFork() {
	return (
		<svg
			aria-hidden="true"
			className="pointer-events-none absolute inset-x-0 top-0 h-[84px] w-full"
			viewBox="0 0 400 84"
			preserveAspectRatio="none"
			fill="none"
		>
			<path
				data-loom-path
				data-loom-branch
				d="M200 6 C200 36 100 48 24 84"
				stroke="var(--loom-gold)"
				strokeWidth="2.2"
				strokeLinecap="round"
				pathLength={1000}
				strokeDasharray="0 1000"
			/>
			<path
				data-loom-path
				data-loom-branch
				d="M200 6 C200 36 300 48 376 84"
				stroke="var(--loom-gold-light)"
				strokeWidth="2.2"
				strokeLinecap="round"
				pathLength={1000}
				strokeDasharray="0 1000"
			/>
		</svg>
	)
}

function useLoomReveal<T extends HTMLElement>(rootRef: RefObject<T | null>) {
	useEffect(() => {
		const root = rootRef.current
		if (!root) return

		const pathEls = Array.from(
			root.querySelectorAll<SVGGeometryElement>("[data-loom-path]"),
		)
		const braidPaths = pathEls.filter(
			(path) => !path.hasAttribute("data-loom-branch"),
		)
		const branchPaths = pathEls.filter((path) =>
			path.hasAttribute("data-loom-branch"),
		)
		const auraEls = Array.from(
			root.querySelectorAll<SVGElement>("[data-loom-aura]"),
		)
		const glintEls = Array.from(
			root.querySelectorAll<SVGElement>("[data-loom-glint]"),
		)
		const fiberEl = root.querySelector<SVGElement>("[data-loom-fiber]")
		const threadEl = root.querySelector<HTMLElement>("[data-loom-thread]")

		const finalizePaths = () => {
			for (const path of pathEls) {
				path.removeAttribute("pathLength")
				path.removeAttribute("stroke-dashoffset")
				if (path.hasAttribute("data-loom-fiber")) {
					path.setAttribute("stroke-dasharray", "2 10")
				} else {
					path.removeAttribute("stroke-dasharray")
				}
			}
		}

		const finalizeMotion = () => {
			if (threadEl) threadEl.style.transform = "scaleY(1)"
		}

		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			finalizePaths()
			finalizeMotion()
			return
		}

		const braidDrawables =
			braidPaths.length > 0 ? svg.createDrawable(braidPaths, 0, 0) : []
		const branchDrawables =
			branchPaths.length > 0 ? svg.createDrawable(branchPaths, 0, 0) : []
		const animations: JSAnimation[] = []
		let played = false
		let idleStarted = false

		const startIdle = () => {
			if (idleStarted) return
			idleStarted = true

			if (auraEls.length > 0) {
				animations.push(
					animate(auraEls, {
						opacity: [0.14, 0.34],
						duration: 2400,
						ease: "inOutSine",
						loop: true,
						alternate: true,
						delay: stagger(260),
					}),
				)
			}

			if (glintEls.length > 0) {
				animations.push(
					animate(glintEls, {
						opacity: 0.85,
						duration: 500,
						ease: "outQuad",
					}),
				)
				animations.push(
					animate(glintEls, {
						strokeDashoffset: ["0", "-1000"],
						duration: 4200,
						ease: "linear",
						loop: true,
						delay: stagger(2100),
					}),
				)
			}

			if (fiberEl) {
				animations.push(
					animate(fiberEl, {
						strokeDashoffset: ["0", "-12"],
						duration: 1300,
						ease: "linear",
						loop: true,
					}),
				)
			}

			if (threadEl) {
				animations.push(
					animate(threadEl, {
						opacity: [1, 0.72],
						duration: 2200,
						ease: "inOutSine",
						loop: true,
						alternate: true,
					}),
				)
			}
		}

		const play = () => {
			if (played) return
			played = true

			let pending = 0
			const settle = () => {
				pending -= 1
				if (pending === 0) {
					finalizePaths()
					startIdle()
				}
			}

			if (braidDrawables.length > 0) {
				pending += 1
				animations.push(
					animate(braidDrawables, {
						draw: ["0 0", "0 1"],
						duration: 1500,
						ease: "inOutQuad",
						delay: stagger(140),
						onComplete: settle,
					}),
				)
			}

			if (branchDrawables.length > 0) {
				pending += 1
				animations.push(
					animate(branchDrawables, {
						draw: ["0 0", "0 1"],
						duration: 750,
						ease: "outCubic",
						delay: stagger(55, {
							start: braidDrawables.length > 0 ? 420 : 280,
						}),
						onComplete: settle,
					}),
				)
			}

			if (threadEl) {
				pending += 1
				animations.push(
					animate(threadEl, {
						scaleY: [0, 1],
						duration: 1100,
						ease: "outExpo",
						onComplete: settle,
					}),
				)
			}

			if (pending === 0) {
				finalizePaths()
				startIdle()
			}
		}

		const observer = new IntersectionObserver(
			(entries) => {
				if (entries.some((entry) => entry.isIntersecting)) {
					observer.disconnect()
					play()
				}
			},
			{ threshold: 0.05 },
		)
		observer.observe(root)

		return () => {
			observer.disconnect()
			for (const animation of animations) animation.cancel()
		}
	}, [rootRef])
}

function NodeBadge({
	step,
	delay,
	scrollerRef,
}: {
	step: TimelineStep
	delay: number
	scrollerRef: RefObject<HTMLDivElement | null>
}) {
	return (
		<motion.div
			className="absolute left-1/2 z-10 flex -translate-x-1/2 flex-col items-center"
			style={{ top: AXIS_Y - NODE_RADIUS }}
			initial={{ opacity: 0, scale: 0 }}
			whileInView={{ opacity: 1, scale: 1 }}
			viewport={{ root: scrollerRef, once: true, amount: 0.7 }}
			transition={{ type: "spring", stiffness: 280, damping: 16, delay }}
		>
			<span
				className={cn(
					"loom-node relative flex h-16 w-16 items-center justify-center",
					"rounded-full text-base font-extrabold",
				)}
			>
				<span className="absolute inset-1 rounded-full border border-loom-on-gold/20" />
				<span className="absolute inset-2.5 rounded-full border border-dashed border-loom-on-gold/25" />
				<span className="relative">{step.stepNumber}</span>
			</span>
			<span
				className="mt-3 whitespace-nowrap text-[11px] font-semibold uppercase
					leading-4 tracking-[0.22em] text-loom-gold-deep dark:text-loom-gold-light"
			>
				{step.timeLabel}
			</span>
		</motion.div>
	)
}

function BulletList({ points }: { points: string[] }) {
	return (
		<ul className="space-y-2 text-sm leading-relaxed text-loom-ink/90">
			{points.map((point) => (
				<li key={point} className="flex items-start gap-2.5">
					<span
						className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-loom-gold"
						style={{
							boxShadow:
								"0 0 8px color-mix(in srgb, var(--loom-aura) 70%, transparent)",
						}}
					/>
					{point}
				</li>
			))}
		</ul>
	)
}

function Milestone({
	step,
	delay,
	scrollerRef,
}: {
	step: TimelineStep
	delay: number
	scrollerRef: RefObject<HTMLDivElement | null>
}) {
	const isTop = step.variant === "top"

	return (
		<div
			className="relative w-[300px] shrink-0 px-3"
			style={{ height: TRACK_H }}
		>
			<BranchFork variant={isTop ? "top" : "bottom"} />

			{/* Top content (above axis) — only for top variant */}
			{isTop && (
				<motion.div
					className="absolute inset-x-3 top-0 flex flex-col items-center justify-end gap-3"
					style={{ bottom: TRACK_H - (AXIS_Y - CONTENT_GAP) }}
					initial={{ opacity: 0, y: -22 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ root: scrollerRef, once: true, amount: 0.5 }}
					transition={{
						duration: 0.5,
						delay,
						ease: [0.22, 1, 0.36, 1],
					}}
				>
					<TimelineCapsule
						title={step.title}
						iconName={step.iconName}
						tone="gold"
					/>
					<div className="loom-card w-full max-w-[250px] rounded-2xl p-4">
						<BulletList points={step.points} />
					</div>
				</motion.div>
			)}

			{/* Bottom content (below axis) — only for bottom variant */}
			{!isTop && (
				<motion.div
					className="absolute inset-x-3 flex flex-col items-center justify-start gap-3"
					style={{ top: AXIS_Y + BOTTOM_GAP, bottom: 0 }}
					initial={{ opacity: 0, y: 22 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ root: scrollerRef, once: true, amount: 0.5 }}
					transition={{
						duration: 0.5,
						delay,
						ease: [0.22, 1, 0.36, 1],
					}}
				>
					<div className="loom-card w-full max-w-[250px] rounded-2xl p-4">
						<BulletList points={step.points} />
					</div>
					<TimelineCapsule
						title={step.title}
						iconName={step.iconName}
						tone="gold-deep"
					/>
				</motion.div>
			)}

			<NodeBadge step={step} delay={delay} scrollerRef={scrollerRef} />
		</div>
	)
}

export default function HorizontalTimeline() {
	const scrollerRef = useRef<HTMLDivElement>(null)
	const dragRef = useRef({ down: false, startX: 0, startScroll: 0 })
	useLoomReveal(scrollerRef)

	useEffect(() => {
		const el = scrollerRef.current
		if (!el) return
		const onWheel = (e: WheelEvent) => {
			e.preventDefault()
			el.scrollLeft += e.deltaY + e.deltaX
		}
		el.addEventListener("wheel", onWheel, { passive: false })
		return () => el.removeEventListener("wheel", onWheel)
	}, [])

	const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
		const el = scrollerRef.current
		if (!el || (e.pointerType === "mouse" && e.button !== 0)) return
		dragRef.current = {
			down: true,
			startX: e.clientX,
			startScroll: el.scrollLeft,
		}
		el.setPointerCapture(e.pointerId)
	}

	const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
		const el = scrollerRef.current
		if (!el || !dragRef.current.down) return
		el.scrollLeft =
			dragRef.current.startScroll - (e.clientX - dragRef.current.startX)
	}

	const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
		const el = scrollerRef.current
		dragRef.current.down = false
		if (!el) return
		if (el.hasPointerCapture(e.pointerId))
			el.releasePointerCapture(e.pointerId)
	}

	return (
		<div className="w-full overflow-hidden">
			{/* Desktop: horizontal scrollable alternating track */}
			<div className="hidden lg:block">
				<div
					ref={scrollerRef}
					onPointerDown={onPointerDown}
					onPointerMove={onPointerMove}
					onPointerUp={onPointerUp}
					onPointerCancel={onPointerUp}
					className="overflow-x-auto pb-4 select-none
						cursor-grab active:cursor-grabbing
						[scrollbar-width:none] [-ms-overflow-style:none]
						[&::-webkit-scrollbar]:hidden"
				>
					<div
						className="relative flex w-max items-start gap-6 px-[calc(50vw-150px)]"
						style={{ height: TRACK_H }}
					>
						{/* Braided golden thread axis, drawn in when the timeline enters view */}
						<div
							className="pointer-events-none absolute left-0 w-full"
							style={{
								top: AXIS_Y - 32,
								height: 64,
							}}
						>
							<LoomBraid />
						</div>
						{TIMELINE_DATA.map((step, i) => (
							<Milestone
								key={step.id}
								step={step}
								delay={i * 0.1}
								scrollerRef={scrollerRef}
							/>
						))}
						<div
							className="shrink-0 self-center whitespace-nowrap pl-1 pr-8
								text-sm font-medium text-loom-gold-deep dark:text-loom-gold-light"
						>
							<span className="inline-block animate-bounce">
								&larr;&rarr;
							</span>
						</div>
					</div>
				</div>
				<p className="mt-3 text-center text-xs text-loom-muted">
					Grab &amp; drag, or scroll to follow the golden threads →
				</p>
			</div>

			{/* Mobile: vertical golden thread timeline */}
			<div className="px-1 sm:px-6 lg:hidden">
				<VerticalTimeline />
			</div>
		</div>
	)
}

function VerticalTimeline() {
	const rootRef = useRef<HTMLDivElement>(null)
	useLoomReveal(rootRef)

	return (
		<div ref={rootRef} className="relative mx-auto max-w-md">
			<div className="pointer-events-none absolute top-0 bottom-0 left-1/2 w-1 -translate-x-1/2">
				<div
					aria-hidden="true"
					data-loom-thread
					className="loom-thread-vertical h-full w-full rounded-full"
					style={{
						transformOrigin: "top",
						transform: "scaleY(0)",
					}}
				/>
			</div>
			<div className="space-y-10 py-2">
				{TIMELINE_DATA.map((step, i) => {
					const isTop = step.variant === "top"
					const tone: CapsuleTone = isTop ? "gold" : "gold-deep"
					const delay = 0.2 + i * 0.15
					return (
						<motion.div
							key={step.id}
							className="relative px-1"
							initial={{ opacity: 0, y: 18 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, margin: "-40px" }}
							transition={{
								duration: 0.5,
								delay,
								ease: [0.22, 1, 0.36, 1],
							}}
						>
							{/* Branches forking from the vertical trunk toward the card */}
							<MobileBranchFork />
							{/* Spool node on the vertical thread */}
							<motion.span
								className={cn(
									"loom-node absolute top-0 left-1/2 z-10 flex h-11 w-11",
									"-translate-x-1/2 items-center justify-center rounded-full",
									"text-sm font-extrabold",
								)}
								initial={{ scale: 0 }}
								whileInView={{ scale: 1 }}
								viewport={{ once: true, margin: "-40px" }}
								transition={{
									type: "spring",
									stiffness: 280,
									damping: 16,
									delay: delay + 0.1,
								}}
							>
								{step.stepNumber}
							</motion.span>

							<div className="relative z-10 pt-14">
								<span
									className="mb-3 block text-center text-[11px]
									font-semibold uppercase leading-4 tracking-[0.22em]
									text-loom-gold-deep dark:text-loom-gold-light"
								>
									{step.timeLabel}
								</span>
								<div className="loom-card rounded-2xl p-5">
									<div className="mb-4 flex justify-center">
										<TimelineCapsule
											title={step.title}
											iconName={step.iconName}
											tone={tone}
										/>
									</div>
									<BulletList points={step.points} />
								</div>
							</div>
						</motion.div>
					)
				})}
			</div>
		</div>
	)
}
