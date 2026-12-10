// What JSONPlaceholder returns for one post (https://jsonplaceholder.typicode.com/posts)
export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

// The state of the request, as ONE value. It can only be in one of these three
// situations at a time, and each situation carries exactly the data it needs:
//   loading -> nothing yet
//   success -> the posts (possibly an empty array: that is the "empty" state)
//   error   -> a message for the user
export type PostsRequest =
  | { status: "loading" }
  | { status: "success"; posts: Post[] }
  | { status: "error"; message: string };
