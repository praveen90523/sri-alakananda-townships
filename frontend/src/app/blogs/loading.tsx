/* Shown while the post list is fetched from the API on the server —
   the spinner the SPA showed inside the list while it fetched. */
export default function BlogsLoading() {
    return (
        <main className="w-full overflow-x-hidden bg-brand-canvas font-sans">
            <div className="flex flex-col items-center justify-center py-20">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-navy border-t-transparent" />
                <p className="mt-4 text-sm font-medium text-brand-muted">Loading articles…</p>
            </div>
        </main>
    );
}
