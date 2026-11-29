import PostEditor from "@/components/admin/PostEditor";
import { requireAdmin } from "@/lib/admin";

export default async function NewPost() {
  const s = await requireAdmin();
  return (<div><h1 className="font-display mb-8 text-4xl font-bold">New post</h1><PostEditor defaultAuthor={s.user.name} /></div>);
}
