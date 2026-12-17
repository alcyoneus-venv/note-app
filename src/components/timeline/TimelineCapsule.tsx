import {
	BookOpen,
	Code2,
	Database,
	Film,
	Globe,
	GraduationCap,
	type LucideIcon,
	Sparkles,
} from "lucide-react"
import { cn } from "@/lib/utils"

const ICONS: Record<string, LucideIcon> = {
	book: BookOpen,
	graduation: GraduationCap,
	code: Code2,
	database: Database,
	globe: Globe,
	film: Film,
	sparkles: Sparkles,
}

export type CapsuleTone = "gold" | "gold-deep"

const TONES: Record<CapsuleTone, { pill: string; icon: string }> = {
	gold: {
		pill: "bg-gradient-to-r from-loom-gold-light via-loom-gold to-loom-gold-light",
		icon: "bg-loom-on-gold/10",
	},
	"gold-deep": {
		pill: "bg-gradient-to-r from-loom-gold via-loom-gold-light to-loom-gold",
		icon: "bg-loom-on-gold/10",
	},
}

export default function TimelineCapsule({
	title,
	iconName,
	tone,
	className,
}: {
	title: string
	iconName: string
	tone: CapsuleTone
	className?: string
}) {
	const Icon = ICONS[iconName] ?? Sparkles
	const toneStyle = TONES[tone]

	return (
		<div
			className={cn(
				"loom-capsule inline-flex max-w-full items-center gap-3 rounded-2xl",
				"py-1.5 pl-1.5 pr-4 text-sm font-bold leading-snug shadow-lg",
				"text-loom-on-gold",
				toneStyle.pill,
				className,
			)}
		>
			<span
				className={cn(
					"flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
					"shadow-inner ring-1 ring-loom-on-gold/25",
					toneStyle.icon,
				)}
			>
				<Icon className="h-5 w-5" />
			</span>
			<span className="min-w-0 text-balance">{title}</span>
		</div>
	)
}
