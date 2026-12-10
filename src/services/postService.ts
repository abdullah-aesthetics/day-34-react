import type { Post } from "../types/post.ts";

// ---------- API logic, kept out of the components ----------
const BASE_URL = "https://jsonplaceholder.typicode.com";
const POSTS_URL = `${BASE_URL}/posts?_limit=8`;

// Our own error type, so the UI can tell WHAT kind of failure happened.
//   network -> no answer at all (offline, server unreachable)
//   http    -> the server answered with a bad status (404, 500, ...)
//   data    -> the answer was not the data we expected
export type PostServiceErrorKind = "network" | "http" | "data";

export class PostServiceError extends Error {
  kind: PostServiceErrorKind;
  status?: number;

  constructor(kind: PostServiceErrorKind, message: string, status?: number) {
    super(message);
    this.name = "PostServiceError";
    this.kind = kind;
    this.status = status;
  }
}

// A type guard: checks at runtime that a value really has the shape of a Post.
function isPost(value: unknown): value is Post {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const post = value as Record<string, unknown>;
  return (
    typeof post.id === "number" &&
    typeof post.userId === "number" &&
    typeof post.title === "string" &&
    typeof post.body === "string"
  );
}

function isAbortError(error: unknown): boolean {
  return error instanceof DOMException && error.name === "AbortError";
}

// ---------- Testing helper ----------
// Open the page with ?insights=error, ?insights=empty or ?insights=slow
// to see those states without breaking your internet connection.
function wait(milliseconds: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    const timerId = setTimeout(resolve, milliseconds);
    signal?.addEventListener(
      "abort",
      () => {
        clearTimeout(timerId);
        reject(new DOMException("Aborted", "AbortError"));
      },
      { once: true }
    );
  });
}

// ---------- The request ----------
// Returns a Promise that is fulfilled with the posts, or rejected with an error.
// "signal" lets the caller cancel the request (AbortController).
export async function fetchPosts(signal?: AbortSignal): Promise<Post[]> {
  const demo = new URLSearchParams(window.location.search).get("insights");
  let url = POSTS_URL;

  if (demo === "error") {
    url = `${BASE_URL}/posts-not-found`; // a wrong address -> 404
  } else if (demo === "empty") {
    url = `${BASE_URL}/posts?userId=0`; // no user has id 0 -> []
  } else if (demo === "slow") {
    await wait(2500, signal); // pretend the connection is slow
  }

  // 1. Send the request. fetch() only REJECTS when no answer arrives at all.
  let response: Response;
  try {
    response = await fetch(url, { signal });
  } catch (error) {
    if (isAbortError(error)) {
      throw error; // we cancelled it ourselves: let the caller ignore it
    }
    throw new PostServiceError("network", "The request could not be sent");
  }

  // 2. fetch() does NOT reject for 404 or 500, so we check response.ok ourselves.
  if (!response.ok) {
    throw new PostServiceError("http", `The server answered with status ${response.status}`, response.status);
  }

  // 3. Convert the response text into JavaScript data (this can fail too).
  let data: unknown;
  try {
    data = await response.json();
  } catch (error) {
    if (isAbortError(error)) {
      throw error;
    }
    throw new PostServiceError("data", "The response was not valid JSON");
  }

  // 4. Valid JSON is still not always the data we expect.
  if (!Array.isArray(data) || !data.every(isPost)) {
    throw new PostServiceError("data", "The response was not a list of posts");
  }

  return data;
}

// Turns any error into a message a normal user can understand.
export function describePostError(error: unknown): string {
  if (error instanceof PostServiceError) {
    if (error.kind === "network") {
      return "We could not reach the server. Check your internet connection and try again.";
    }
    if (error.kind === "http") {
      if (error.status === 404) {
        return "The posts could not be found (error 404). The address may be wrong.";
      }
      if (error.status !== undefined && error.status >= 500) {
        return `The server has a problem (error ${error.status}). Please try again later.`;
      }
      return `The server rejected the request (error ${error.status}).`;
    }
    return "The server answered, but the data was not in the format we expected.";
  }
  return "Something unexpected went wrong. Please try again.";
}
