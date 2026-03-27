import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import getPosts, { addPost, deletePost, getPostsByUser, updatePost } from "@/api/postApi";
import type { PostsResponse } from "@/types/post";


const usePosts = (userId?: string) => {
  return useQuery<PostsResponse>({
    queryKey: userId ? ["posts", userId] : ["posts"],
    queryFn: () => (userId ? getPostsByUser(userId) : getPosts()),
  });
};


export const useAddPost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addPost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });
};

export const useUpdatePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updatePost,

    onSuccess: () => {
      
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });
};


export const useDeletePost = () => {
  const queryClient = useQueryClient(); 

  return useMutation({
    mutationFn: deletePost,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });
};

export default usePosts;
