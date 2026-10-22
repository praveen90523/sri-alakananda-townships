/* ============================================================
   PROJECT VIDEO MENU DATA — Sri Alakananda Townships

   Drives the "Project Videos" dropdown in the header only. The
   titles, localities and YouTube IDs are the ones the Project
   Videos page already publishes; Anakapalli is listed as a
   region with no walkthrough filmed yet, so it renders as a
   heading with an empty state rather than a link.

   This is kept separate from src/views/ProjectVideos.tsx on
   purpose — that page is intentionally left untouched, so the
   two lists must be updated together when a video is added.
   ============================================================ */

export const VIDEOS_PATH = "/projects/videos";

export interface ProjectVideo {
    slug: string;
    title: string;
    location: string;
    youtubeId: string | null;
    path: string;
}

export interface VideoMenuGroup {
    slug: string;
    name: string;
    videos: ProjectVideo[];
}

export const VIDEO_MENU_GROUPS: VideoMenuGroup[] = [
    {
        slug: "anakapalli",
        name: "Anakapalli",
        videos: [],
    },
    {
        slug: "visakhapatnam",
        name: "Visakhapatnam",
        videos: [
            {
                slug: "sai-vijaya",
                title: "Sai Vijaya",
                location: "Chinnapuram",
                youtubeId: "9OpS-Mw9PuM",
                path: "/projects/videos/sai-vijaya",
            },
        ],
    },
    {
        slug: "vizianagaram",
        name: "Vizianagaram",
        videos: [
            {
                slug: "ramabhanam",
                title: "Ramabhanam",
                location: "Gotlam",
                youtubeId: "o9YBVwnMAF8",
                path: "/projects/videos/ramabhanam",
            },
            {
                slug: "royal-resorts",
                title: "Royal Resorts",
                location: "Nellimarla",
                youtubeId: null,
                path: "/projects/videos/royal-resorts",
            },
            {
                slug: "sri-sai-nivas",
                title: "Sri Sai Nivas",
                location: "Korukonda",
                youtubeId: "2aGWbhAQzJI",
                path: "/projects/videos/sri-sai-nivas",
            },
            {
                slug: "sri-shanti-nivas",
                title: "Sri Shanti Nivas",
                location: "Duppada",
                youtubeId: "fFyYWc3L-Kw",
                path: "/projects/videos/sri-shanti-nivas",
            },
        ],
    },
];
