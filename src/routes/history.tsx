import { createFileRoute, Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { z } from "zod";
import { GamePortal } from "../components/game-portal";
import { catalogManifestQueryOptions, catalogPageQueryOptions } from "../lib/catalog";

export const Route = createFileRoute("/history")({
  validateSearch: z.object({ q: z.string().optional() }),
  loader: async ({ context }) => {
    await Promise.all([
      context.queryClient.ensureQueryData(catalogManifestQueryOptions()),
      context.queryClient.ensureQueryData(catalogPageQueryOptions("all", 1)),
    ]);
  },
  head: () => ({ meta: [
    { title: "Recently played | Fresh Games" },
    { name: "description", content: "Return to games started in this tab session. No accounts or sign-up required." },
    { property: "og:title", content: "Recently played | Fresh Games" },
    { property: "og:description", content: "Return to games started in this tab session. No accounts or sign-up required." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: CatalogPage,
  errorComponent: CatalogError,
  notFoundComponent: () => <main className="game-player-missing"><h1>Collection not found</h1><Link to="/">Browse all games</Link></main>,
});

function CatalogPage() {
  const { q } = Route.useSearch();
  const navigate = Route.useNavigate();
  return <GamePortal collection="all" historyOnly title="Recently played" description="Return to games started in this tab session. No accounts or sign-up required."
    searchQuery={q ?? ""}
    onSearchChange={(query) => void navigate({ to: ".", replace: true, resetScroll: false, search: query ? { q: query } : {} })} />;
}

function CatalogError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return <main className="game-player-missing"><h1>The games didn’t load</h1>
    <p>Please try loading the catalog again.</p>
    <button type="button" onClick={() => { void router.invalidate(); reset(); }}>Try again</button>
    <Link to="/">Browse all games</Link></main>;
}
