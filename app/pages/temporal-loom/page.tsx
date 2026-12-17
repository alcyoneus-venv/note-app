import ScrambleText from "@/components/ScrambleText"
import HorizontalTimeline from "@/components/timeline/HorizontalTimeline"

export default function TemporalLoomPage() {
	return (
		<div className="relative overflow-hidden px-4 py-16 sm:px-6">
			<div
				aria-hidden="true"
				className="loom-aura pointer-events-none absolute inset-x-0 top-0 h-[520px]"
			/>

			<div className="relative mx-auto mb-12 max-w-5xl text-center">
				<span
					className="loom-kicker inline-flex items-center gap-2 rounded-full
					px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.28em]
					text-loom-ink/80"
				>
					<span
						aria-hidden="true"
						className="h-1.5 w-1.5 rounded-full bg-loom-gold"
						style={{
							boxShadow:
								"0 0 10px color-mix(in srgb, var(--loom-aura) 80%, transparent)",
						}}
					/>
					Temporal Loom
				</span>

				<h1 className="mt-5 mb-3 text-3xl font-bold tracking-tight sm:text-4xl">
					<ScrambleText
						text="For All Time. Always."
						className="loom-title-gradient"
					/>
				</h1>
				<p className="mx-auto max-w-xl text-sm leading-relaxed text-grey-dark sm:text-base dark:text-grey-light">
					Raw time, refined into a physical timeline — every chapter a
					golden thread woven into one story.
				</p>
			</div>

			<HorizontalTimeline />
		</div>
	)
}
