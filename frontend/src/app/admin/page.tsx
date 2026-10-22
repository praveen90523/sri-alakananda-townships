import AdminLogin from "../../views/AdminLogin";
import { pageMetadata } from "../../lib/metadata";

export const metadata = pageMetadata({
    title: "Admin Login | Sri Alakananda Townships",
    description: "Sign in to manage the Sri Alakananda Townships blog.",
    path: "/admin",
    robots: "noindex, nofollow",
});

export default function AdminLoginPage() {
    return <AdminLogin />;
}
