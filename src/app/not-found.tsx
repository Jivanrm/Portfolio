import { ButtonLink } from "@/components/Button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col items-start px-4 py-24 sm:px-6">
      <div className="panel-label">404</div>
      <h1 className="display-font mt-2 text-4xl font-semibold text-navy">Page not found</h1>
      <p className="mt-3 max-w-lg text-ink-soft">
        This page is not on the site. Go back home or open the project list.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/">Home</ButtonLink>
        <ButtonLink href="/projects" variant="secondary">
          Projects
        </ButtonLink>
      </div>
    </div>
  );
}
