"use client"

import { useMemo, useState } from "react"
import AnimatedCard from "@/components/motion/AnimatedCard"
import type { GithubAccountProjects } from "@/lib/github"
import { cn } from "@/lib/utils"
import type { GithubProject } from "@/models/Project"

const dateFormatter = new Intl.DateTimeFormat("en-US", {
	month: "short",
	day: "numeric",
	year: "numeric",
	timeZone: "UTC",
})

function GithubMark() {
	return (
		<svg
			className="h-3.5 w-3.5"
			aria-hidden="true"
			viewBox="0 0 24 24"
			fill="currentColor"
		>
			<path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
		</svg>
	)
}

function formatUpdatedAt(value: string) {
	const date = new Date(value)
	return Number.isNaN(date.getTime()) ? value : dateFormatter.format(date)
}

function ProjectCard({
	project,
	index,
}: {
	project: GithubProject
	index: number
}) {
	return (
		<AnimatedCard
			delay={Math.min(index * 0.06, 0.3)}
			className="flex h-full flex-col justify-between p-5"
		>
			<div>
				<div className="mb-2 flex items-start justify-between gap-2">
					<a
						href={project.html_url}
						target="_blank"
						rel="noopener noreferrer"
						className="text-lg font-bold text-dark-grey transition-colors duration-200 hover:text-sky-blue dark:text-white"
					>
						{project.name}
					</a>
					{project.role && (
						<span className="shrink-0 rounded-full bg-sky-blue/10 px-2 py-0.5 text-xs font-medium text-sky-blue-dark dark:text-sky-blue-light">
							{project.role}
						</span>
					)}
				</div>
				<p className="line-clamp-3 text-sm text-grey-dark dark:text-grey-light">
					{project.description || "No description available."}
				</p>
			</div>

			<div className="mt-4 flex items-center justify-between border-t border-card-border pt-4 text-xs text-grey-dark dark:text-grey-light">
				<div className="flex items-center gap-3">
					{project.language && (
						<span className="font-medium text-dark-grey-light dark:text-grey-light">
							{project.language}
						</span>
					)}
					<span className="flex items-center gap-1">
						★ {project.stargazers_count}
					</span>
				</div>
				<span>{formatUpdatedAt(project.updated_at)}</span>
			</div>
		</AnimatedCard>
	)
}

function AccountColumn({ entry }: { entry: GithubAccountProjects }) {
	const { account, projects } = entry
	const [query, setQuery] = useState("")
	const isNew = account.id === "new"

	const filtered = useMemo(() => {
		const q = query.trim().toLowerCase()
		if (!q) return projects
		return projects.filter(
			(p) =>
				p.name.toLowerCase().includes(q) ||
				(p.description ?? "").toLowerCase().includes(q) ||
				(p.language ?? "").toLowerCase().includes(q),
		)
	}, [projects, query])

	return (
		<section className="rounded-3xl border border-card-border/70 bg-card-bg/40 p-4 backdrop-blur-xl sm:p-5">
			<div className="mb-4 flex flex-wrap items-start justify-between gap-3">
				<div>
					<div className="flex flex-wrap items-center gap-2">
						<span
							className={cn(
								"inline-flex items-center rounded-full px-2.5 py-0.5",
								"text-[10px] font-bold uppercase tracking-wider",
								isNew
									? "bg-sky-blue text-white"
									: "bg-grey/15 text-grey-dark dark:text-grey-light",
							)}
						>
							{account.badge}
						</span>
						<h2 className="text-base font-bold text-dark-grey dark:text-white">
							@{account.username}
						</h2>
					</div>
					<p className="mt-1 text-xs text-grey-dark dark:text-grey-light">
						{account.description}
					</p>
				</div>
				<a
					href={`https://github.com/${account.username}`}
					target="_blank"
					rel="noopener noreferrer"
					className="inline-flex items-center gap-1.5 rounded-full bg-sky-blue
						px-3 py-1.5 text-xs font-semibold text-white shadow-sm
						transition-all duration-200 hover:-translate-y-0.5
						hover:bg-sky-blue-dark"
				>
					<GithubMark />
					Visit GitHub
				</a>
			</div>

			<input
				type="search"
				value={query}
				onChange={(e) => setQuery(e.target.value)}
				placeholder={`Search ${account.label.toLowerCase()} projects…`}
				aria-label={`Search ${account.label} GitHub projects`}
				className="mb-4 w-full rounded-xl border border-card-border bg-background
					px-4 py-2.5 text-sm text-dark-grey transition-all duration-200
					placeholder:text-grey focus:border-sky-blue focus:ring-2
					focus:ring-sky-blue/20 focus:outline-none dark:text-white"
			/>

			{filtered.length === 0 ? (
				<p className="rounded-2xl border border-dashed border-card-border px-4 py-10 text-center text-sm text-grey-dark dark:text-grey-light">
					{query.trim()
						? `No projects match "${query}".`
						: "No repositories to show yet."}
				</p>
			) : (
				<ul className="space-y-4">
					{filtered.map((project, i) => (
						<li key={`${account.id}-${project.id}`}>
							<ProjectCard project={project} index={i} />
						</li>
					))}
				</ul>
			)}
		</section>
	)
}

export default function ProjectGrid({
	accounts,
}: {
	accounts: GithubAccountProjects[]
}) {
	return (
		<div className="grid items-start gap-6 md:grid-cols-2">
			{accounts.map((entry) => (
				<AccountColumn key={entry.account.id} entry={entry} />
			))}
		</div>
	)
}
