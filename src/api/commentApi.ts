import api from "./baseApiInstance";
import type { CommentsResponse } from "@/types/comments";

export const getCommentsByPost = async (
  postId: number,
): Promise<CommentsResponse> => {
  const res = await api.get(`/comments/post/${postId}`);
  return res.data;
};
