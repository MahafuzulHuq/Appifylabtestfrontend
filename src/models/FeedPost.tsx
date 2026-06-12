interface FeedPost {
  id: string;
  content: string;
  imageUrl: string | null;
  visibility: "public" | "private";
  createdAt: string;
  author: Author;
  likedByMe: boolean;
  likeCount: number;
  commentCount: number;
}


interface PostListProps {
  refreshTrigger: boolean;
}


interface FeedTextAreaProps {
  onPostCreated: () => void;
}