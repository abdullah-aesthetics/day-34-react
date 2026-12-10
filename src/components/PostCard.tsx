interface PostCardProps {
  id: number;
  userId: number;
  title: string;
  body: string;
}

// One post. A reusable component: it only displays the props it receives.
function PostCard({ id, userId, title, body }: PostCardProps) {
  return (
    <article className="post-card">
      <p className="post-meta">
        Insight #{id} &middot; Author {userId}
      </p>
      <h3>{title}</h3>
      <p className="post-body">{body}</p>
    </article>
  );
}

export default PostCard;
