import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Link, useHydrated, useNavigate } from "@tanstack/react-router";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import {
  Gamepad2,
  History,
  Home,
  Menu,
  Moon,
  Search,
  Shuffle,
  Snowflake,
  Sparkles,
  Sun,
  X,
} from "lucide-react";

import { catalogManifestQueryOptions, catalogPageQueryOptions } from "../lib/catalog";
import type { CatalogGameSummary } from "../lib/catalog-shared";
import { VirtualGameGrid } from "./virtual-game-grid";
import { getGameHistory, getServerGameHistory, subscribeToGameHistory } from "../lib/game-history";
import "../styles/pages/catalog.css";

type GamePortalProps = {
  collection: string;
  title: string;
  description: string;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  historyOnly?: boolean;
};

type WorkerResponse = {
  id: number;
  items: CatalogGameSummary[];
  error: string | null;
};

export function GamePortal({ collection, title, description, searchQuery, onSearchChange, historyOnly = false }: GamePortalProps) {
  const hydrated = useHydrated();
  const playedGames = useSyncExternalStore(subscribeToGameHistory, getGameHistory, getServerGameHistory);
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { data: initialPage } = useSuspenseQuery(catalogPageQueryOptions(collection, 1));
  const { data: manifest } = useSuspenseQuery(catalogManifestQueryOptions());
  const [items, setItems] = useState(initialPage?.items ?? []);
  const [nextPage, setNextPage] = useState(2);
  const [loadingMore, setLoadingMore] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [searchItems, setSearchItems] = useState<CatalogGameSummary[]>([]);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const workerRef = useRef<Worker | null>(null);
  const requestRef = useRef(0);
  const loadingRef = useRef(false);

  useEffect(() => {
    const stored = window.localStorage.getItem("fresh-games-theme");
    const preferred = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    setTheme(stored === "dark" || stored === "light" ? stored : preferred);
  }, []);

  useEffect(() => {
    document.documentElement.dataset["theme"] = theme;
    window.localStorage.setItem("fresh-games-theme", theme);
  }, [theme]);

  useEffect(() => {
    const worker = new Worker(new URL("../lib/catalog-search.worker.ts", import.meta.url), { type: "module" });
    workerRef.current = worker;
    worker.onmessage = (event: MessageEvent<WorkerResponse>) => {
      if (event.data.id !== requestRef.current) return;
      setSearchItems(event.data.items);
      setSearchError(event.data.error ?? "");
      setSearching(false);
    };
    worker.onerror = () => {
      setSearchError("Search is unavailable right now. Please try again.");
      setSearching(false);
    };
    return () => {
      worker.terminate();
      workerRef.current = null;
    };
  }, []);

  const normalizedQuery = searchQuery.trim();
  useEffect(() => {
    if (!normalizedQuery) {
      requestRef.current += 1;
      setSearchItems([]);
      setSearchError("");
      setSearching(false);
      return;
    }
    setSearching(true);
    const id = ++requestRef.current;
    const timeout = window.setTimeout(() => {
      workerRef.current?.postMessage({ id, query: normalizedQuery });
    }, 140);
    return () => window.clearTimeout(timeout);
  }, [normalizedQuery]);

  const loadMore = useCallback(() => {
    if (loadingRef.current || !initialPage || nextPage > initialPage.totalPages || normalizedQuery) return;
    loadingRef.current = true;
    setLoadingMore(true);
    setLoadError("");
    void queryClient
      .fetchQuery(catalogPageQueryOptions(collection, nextPage))
      .then((page) => {
        if (!page) throw new Error("Page unavailable");
        setItems((current) => {
          const existing = new Set(current.map((item) => item.slug));
          return [...current, ...page.items.filter((item) => !existing.has(item.slug))];
        });
        setNextPage(page.page + 1);
      })
      .catch(() => setLoadError("More games could not be loaded. Please try again."))
      .finally(() => {
        loadingRef.current = false;
        setLoadingMore(false);
      });
  }, [collection, initialPage, nextPage, normalizedQuery, queryClient]);

  const playRandom = () => {
    const choices = items.length > 0 ? items : initialPage?.items ?? [];
    const game = choices[Math.floor(Math.random() * choices.length)];
    if (game) void navigate({ to: "/game/$slug", params: { slug: game.slug } });
  };

  const displayedItems = normalizedQuery ? searchItems : historyOnly ? playedGames : items;
  const hasMore = !historyOnly && !normalizedQuery && Boolean(initialPage && nextPage <= initialPage.totalPages);

  if (!initialPage) throw new Error("This catalog collection is unavailable");

  return (
    <div className="portal-shell">
      <a className="portal-skip-link" href="#main-content">Skip to games</a>
      <header className="portal-header">
        <button
          type="button"
          className="portal-icon-button portal-menu-button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          disabled={!hydrated}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <Link to="/" className="portal-brand" aria-label="Fresh Games home">
          <span className="fresh-games-wordmark">Fresh<br />Games</span>
        </Link>
        <label className="portal-search">
          <Search size={19} aria-hidden="true" />
          <span className="portal-visually-hidden">Search all games</span>
          <input
            type="search"
            disabled={!hydrated}
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder={`Search ${manifest.total.toLocaleString()} games…`}
            aria-label="Search all games"
            autoComplete="off"
          />
          {searchQuery && (
            <button type="button" aria-label="Clear search" onClick={() => onSearchChange("")}>
              <X size={17} />
            </button>
          )}
        </label>
        <span className="portal-total"><Sparkles size={15} /> {manifest.total.toLocaleString()} games</span>
        <button
          type="button"
          className="portal-icon-button"
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          disabled={!hydrated}
          onClick={() => setTheme((current) => current === "dark" ? "light" : "dark")}
        >
          {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </header>

      {menuOpen && <button type="button" className="portal-menu-backdrop" aria-label="Close menu" onClick={() => setMenuOpen(false)} />}
      <aside id="site-navigation" className={`portal-sidebar${menuOpen ? " portal-sidebar-open" : ""}`} aria-label="Main navigation">
        <nav>
          <Link to="/" className="portal-nav-link" onClick={() => setMenuOpen(false)}><Home size={20} /><span>Home</span></Link>
          <Link to="/history" className="portal-nav-link" onClick={() => setMenuOpen(false)}><History size={20} /><span>History</span></Link>
          <button type="button" className="portal-nav-link" onClick={playRandom}><Shuffle size={20} /><span>Random</span></button>
          <Link to="/tags/christmas" className="portal-nav-link" onClick={() => setMenuOpen(false)}><Sparkles size={20} /><span>Christmas</span></Link>
          <Link to="/tags/winter" className="portal-nav-link" onClick={() => setMenuOpen(false)}><Snowflake size={20} /><span>Winter</span></Link>
          <p className="portal-nav-label">Categories</p>
          {manifest.categories.slice(0, 9).map((category) => (
            <Link
              key={category.slug}
              to="/category/$slug"
              params={{ slug: category.slug }}
              className="portal-nav-link portal-category-link"
              onClick={() => setMenuOpen(false)}
            >
              <Gamepad2 size={18} /><span>{category.name}</span><small>{category.count.toLocaleString()}</small>
            </Link>
          ))}
        </nav>
      </aside>

      <main className="portal-main" id="main-content">
        <section className="portal-intro">
          <p className="portal-eyebrow">Free online games · No sign-up</p>
          <h1>{normalizedQuery ? `Search results for “${normalizedQuery}”` : title}</h1>
          <p>{normalizedQuery ? "Matching titles and categories from the complete catalog." : description}</p>
          <span>{normalizedQuery ? `${displayedItems.length} shown (up to 60 matches)` : historyOnly ? `${playedGames.length} games in this tab session` : `${initialPage.total.toLocaleString("en-US")} catalog titles`}</span>
        </section>

        <div className="portal-results-status" role="status" aria-live="polite">
          {searching ? "Searching the full catalog…" : searchError || loadError}
        </div>

        <VirtualGameGrid items={displayedItems} hasMore={hasMore} loadingMore={loadingMore} onLoadMore={loadMore} />

        {historyOnly && !normalizedQuery && playedGames.length === 0 && <div className="portal-empty"><History size={42} /><h2>No games played yet</h2><p>Start a game and it will appear here while you browse in this tab. History resets when you reload.</p><Link to="/">Browse all games</Link></div>}

        {!searching && normalizedQuery && displayedItems.length === 0 && !searchError && (
          <div className="portal-empty">
            <Search size={42} />
            <h2>No games found</h2>
            <p>Try a shorter title or browse a category from the menu.</p>
            <button type="button" onClick={() => onSearchChange("")}>Show all games</button>
          </div>
        )}
        {loadError && <button type="button" className="portal-retry" onClick={loadMore}>Try loading more</button>}
        {loadingMore && <p className="portal-loading">Loading more games…</p>}

        <footer className="portal-footer">
          <p>Fresh Games</p>
          <p>Play in your browser. No downloads or accounts required.</p>
          <p>Games are supplied by their public distribution providers; availability and device controls vary by title.</p>
        </footer>
      </main>
    </div>
  );
}
