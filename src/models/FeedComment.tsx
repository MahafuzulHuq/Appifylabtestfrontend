
interface FeedComment {
  id: string;
  content: string;
  createdAt: string;
  parentId: string | null;
  author: Author;
  likedByMe: boolean;
  likeCount: number;
  replies: FeedComment[];
}


interface FeedEvent {
  id: string;
  day: string;
  month: string;
  title: string;
  imageSrc: string;
  singleEventUrl: string;
  attendeesCount: number;
}
