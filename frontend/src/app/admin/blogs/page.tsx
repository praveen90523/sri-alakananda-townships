import AdminBlogs from "../../../views/AdminBlogs";
import { pageMetadata } from "../../../lib/metadata";

export const metadata = pageMetadata({
    title: "Blog Management | Sri Alakananda Townships",
    description: "Create, edit and publish Sri Alakananda Townships blog posts.",
    path: "/admin/blogs",
    robots: "noindex, nofollow",
});

export default function AdminBlogsPage() {
    return <AdminBlogs />;
}
