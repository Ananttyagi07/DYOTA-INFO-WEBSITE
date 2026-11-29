import { requireAdmin } from "@/lib/admin";
import { notFound } from "next/navigation";
import PostEditor from "@/components/admin/PostEditor";
import { deletePost } from "../../actions";
import { getPostById } from "@/lib/content";

export default async function EditPost({ params }: PageProps<"/admin/blog/[id]">) {
  await requireAdmin();
  const post = await getPostById(Number((await params).id));
  if (!post) notFound();
  return (
    <div>
      <h1 className="font-display mb-8 text-4xl font-bold">Edit post</h1>
      <PostEditor post={post} defaultAuthor={post.author_name} />
      <form action={deletePost} className="mt-10 border-t border-line pt-6"><input type="hidden" name="id" value={post.id} /><button className="btn btn-ghost !border-red-700 !text-red-700 hover:!bg-red-700 hover:!text-white">Delete post</button></form>
    </div>
  );
}
