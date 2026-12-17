export type TimelineVariant = "top" | "bottom"

export type TimelineStep = {
	id: string
	stepNumber: string
	timeLabel: string
	title: string
	points: string[]
	iconName: string
	variant: TimelineVariant
}

export const TIMELINE_DATA: TimelineStep[] = [
	{
		id: "smp",
		stepNumber: "01",
		timeLabel: "Early years",
		title: "SMP Negeri 1 Madiun",
		points: ["Learned HTML & CSS basics", "First steps into web pages"],
		iconName: "book",
		variant: "top",
	},
	{
		id: "sma",
		stepNumber: "02",
		timeLabel: "2023",
		title: "SMA Negeri 1 Madiun",
		points: ["Multimedia & promotional work", "Media/web fundamentals"],
		iconName: "film",
		variant: "bottom",
	},
	{
		id: "politeknik",
		stepNumber: "03",
		timeLabel: "2024 - Present",
		title: "Politeknik Negeri Madiun",
		points: [
			"Software Engineering — Undergraduate",
			"Building full-stack projects with Next.js & TypeScript",
		],
		iconName: "code",
		variant: "top",
	},
	{
		id: "ub",
		stepNumber: "04",
		timeLabel: "Resigned",
		title: "Universitas Brawijaya",
		points: ["Resigned from the program"],
		iconName: "graduation",
		variant: "bottom",
	},
	{
		id: "bps",
		stepNumber: "05",
		timeLabel: "Internship",
		title: "Badan Pusat Statistik Kabupaten Magetan",
		points: [
			"Data Management & Networking",
			"Sedap Magetan Application",
			"Antrian backend development",
		],
		iconName: "database",
		variant: "top",
	},
]
