import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router";
import PageHero from "../components/general/PageHero";
import SeoMeta from "../components/general/SeoMeta";

function NotFound() {
  return (
    <>
      <SeoMeta
        title="Page Not Found"
        description="The requested page could not be found."
      />

      <PageHero>
        <div className="py-8 sm:py-12">
          <p className="text-xs font-bold tracking-[0.2em] text-accent-ink uppercase">
            404
          </p>
          <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            Page Not Found
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
            The page you requested does not exist or moved to another URL.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-ink-strong transition-colors hover:bg-accent-hover"
            >
              <ArrowLeftIcon aria-hidden="true" className="size-4" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </PageHero>
    </>
  );
}

export default NotFound;
