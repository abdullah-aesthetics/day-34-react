import { useEffect, useState } from "react";
import type { ChangeEvent } from "react";
import { describePostError, fetchPosts } from "../services/postService.ts";
import type { PostsRequest } from "../types/post.ts";
import PostCard from "./PostCard.tsx";

interface LatestInsightsProps {
  title: string;
  intro: string;
}

const SKELETON_COUNT = 8; // placeholder cards shown while loading

function LatestInsights({ title, intro }: LatestInsightsProps) {
  // 1. State
  // The request: loading, success (with posts) or error (with a message).
  const [request, setRequest] = useState<PostsRequest>({ status: "loading" });
  // What the user typed in the search box.
  const [search, setSearch] = useState("");
  // A counter. Changing it re-runs the effect below, which fetches the posts again.
  const [refreshCount, setRefreshCount] = useState(0);

  // 2. Side effect: fetch the posts after the component renders,
  //    and again every time refreshCount changes.
  useEffect(() => {
    // Lets us cancel the request if the component goes away or the effect runs again
    const controller = new AbortController();

    // useEffect must not receive an async function, so we define one inside and call it
    async function loadPosts() {
      try {
        const posts = await fetchPosts(controller.signal);
        setRequest({ status: "success", posts });
      } catch (error) {
        if (controller.signal.aborted) {
          return; // cancelled on purpose: do not show an error
        }
        console.error("Loading posts failed:", error); // details for the developer
        setRequest({ status: "error", message: describePostError(error) }); // message for the user
      }
    }

    loadPosts();

    // Cleanup: runs before the effect runs again and when the component is removed
    return () => controller.abort();
  }, [refreshCount]);

  // 3. Event handlers
  function handleSearchChange(event: ChangeEvent<HTMLInputElement>) {
    setSearch(event.target.value);
  }

  function clearSearch() {
    setSearch("");
  }

  function refresh() {
    setRequest({ status: "loading" }); // show the loading state right away
    setRefreshCount((previous) => previous + 1); // ...then run the effect again
  }

  // 4. Derived data: calculated on every render from "request" and "search".
  //    It is NOT stored in state, so it can never get out of date.
  const isLoading = request.status === "loading";
  const posts = request.status === "success" ? request.posts : [];
  const query = search.trim().toLowerCase();
  const visiblePosts = posts.filter((post) => post.title.toLowerCase().includes(query));

  // 5. Choose what to show. Only ONE of these is returned at a time.
  function renderContent() {
    if (request.status === "loading") {
      return (
        <div>
          <p className="insights-status" role="status">
            <span className="spinner" aria-hidden="true"></span>
            Loading the latest insights…
          </p>
          <div className="grid post-grid" aria-hidden="true">
            {Array.from({ length: SKELETON_COUNT }, (_, index) => (
              <div className="post-card skeleton" key={index}>
                <span className="skeleton-line skeleton-short"></span>
                <span className="skeleton-line"></span>
                <span className="skeleton-line"></span>
                <span className="skeleton-line skeleton-medium"></span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (request.status === "error") {
      return (
        <div className="empty-state state-error" role="alert">
          <p className="empty-title">We could not load the insights</p>
          <p>{request.message}</p>
          <button className="btn btn-dark btn-small" type="button" onClick={refresh}>
            Try again
          </button>
        </div>
      );
    }

    // From here the request succeeded
    if (request.posts.length === 0) {
      return (
        <div className="empty-state">
          <p className="empty-title">No insights available</p>
          <p>The server answered, but there are no posts to show right now.</p>
          <button className="btn btn-dark btn-small" type="button" onClick={refresh}>
            Refresh
          </button>
        </div>
      );
    }

    if (visiblePosts.length === 0) {
      return (
        <div className="empty-state">
          <p className="empty-title">No posts match &ldquo;{search.trim()}&rdquo;</p>
          <p>Try a different word from the title.</p>
          <button className="btn btn-dark btn-small" type="button" onClick={clearSearch}>
            Clear search
          </button>
        </div>
      );
    }

    return (
      <div className="grid post-grid">
        {visiblePosts.map((post) => (
          <PostCard key={post.id} id={post.id} userId={post.userId} title={post.title} body={post.body} />
        ))}
      </div>
    );
  }

  return (
    <section className="section" id="insights">
      <div className="container">
        <div className="section-heading">
          <h2>{title}</h2>
          <p>{intro}</p>
        </div>

        <div className="insights-controls">
          <div className="insights-search">
            <label htmlFor="insights-search">Search by title</label>
            <div className="search-row">
              <input
                id="insights-search"
                type="search"
                value={search}
                onChange={handleSearchChange}
                placeholder="For example: qui"
                autoComplete="off"
                disabled={request.status !== "success" || request.posts.length === 0}
              />
              {/* &&: the button exists only while there is text to clear */}
              {search !== "" && (
                <button className="btn btn-secondary btn-small" type="button" onClick={clearSearch}>
                  Clear search
                </button>
              )}
            </div>
          </div>

          <button className="btn btn-secondary" type="button" onClick={refresh} disabled={isLoading}>
            {isLoading ? "Loading…" : "Refresh"}
          </button>
        </div>

        {request.status === "success" && request.posts.length > 0 && (
          <p className="result-count" aria-live="polite">
            Showing {visiblePosts.length} of {request.posts.length} posts
          </p>
        )}

        {renderContent()}
      </div>
    </section>
  );
}

export default LatestInsights;
