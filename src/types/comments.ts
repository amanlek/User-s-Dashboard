export interface Comment {
  id: number;
  body: string;
  postId: number;
}

export interface CommentsResponse {
  comments: Comment[];
}
