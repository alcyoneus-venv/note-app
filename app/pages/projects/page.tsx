import { getGithubProjectsByAccount } from "@/lib/github"
import ProjectGrid from "./ProjectGrid"

export default async function ProjectsPage() {
	const accounts = await getGithubProjectsByAccount()

	return (
		<div className="px-6 py-16">
			<div className="mx-auto max-w-6xl">
				<div className="mb-10 text-center">
					<h1 className="mb-3 text-3xl font-bold text-dark-grey sm:text-4xl dark:text-white">
						Projects!
					</h1>
					<p className="text-sm text-grey-dark dark:text-grey-light">
						Two GitHub chapters — the old account and the new one,
						side by side.
					</p>
				</div>

				<ProjectGrid accounts={accounts} />
			</div>
		</div>
	)
}
