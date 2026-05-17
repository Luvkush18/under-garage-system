"use client";

import { useState } from "react";
import { Plus, Megaphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { currentUser, getUserInitialColor } from "@/lib/fakeUser";
import { formatDistanceToNow, parseISO } from "date-fns";
import { cn } from "@/lib/utils";

interface Announcement {
  id: string;
  title: string;
  content: string;
  authorId: string;
  authorName: string;
  authorInitial: string;
  createdAt: string; // ISO datetime string
}

const SEED: Announcement[] = [
  {
    id: "a1",
    title: "MVP Demo Ready",
    content:
      "The first version of PropertyHub is ready for internal demo. I've recorded a 5-minute walkthrough video. Please watch it before our next sync and drop your feedback in the thread. Focus on the property listing flow and the dashboard.",
    authorId: "1",
    authorName: "Luvkush",
    authorInitial: "L",
    createdAt: "2026-05-17T09:00:00",
  },
  {
    id: "a2",
    title: "Backend deployed to staging",
    content:
      "All API endpoints are now live on the staging environment. The base URL is api-staging.propertyhub.in. Auth, listings, and search endpoints are all working. Please test against staging before we move to production.",
    authorId: "2",
    authorName: "Manas",
    authorInitial: "M",
    createdAt: "2026-05-17T06:00:00",
  },
  {
    id: "a3",
    title: "3 new leads from LinkedIn",
    content:
      "Just spoke to 3 property dealers in Pune who expressed genuine interest. Two of them asked for a demo this week. Logging them in our Leads tracker — look for Sunita Properties, Arvind Realty, and one more from Kothrud area.",
    authorId: "3",
    authorName: "Aditya",
    authorInitial: "A",
    createdAt: "2026-05-16T14:30:00",
  },
  {
    id: "a4",
    title: "Weekly sync notes — 15 May",
    content:
      "Key decisions from today's sync: (1) We're going freemium-first, paid tier at ₹999/mo. (2) Launch target is 15 June 2026. (3) Aditya to close at least 2 beta customers by end of May. (4) Manas to have staging API ready by 17 May.",
    authorId: "1",
    authorName: "Luvkush",
    authorInitial: "L",
    createdAt: "2026-05-15T11:00:00",
  },
  {
    id: "a5",
    title: "Tech stack confirmed — Next.js + Supabase",
    content:
      "After evaluating Firebase, PlanetScale, and Supabase, we're going with Next.js for frontend and Supabase for backend. Main reasons: better pricing at our scale, great TypeScript support, and built-in auth. No switching later.",
    authorId: "2",
    authorName: "Manas",
    authorInitial: "M",
    createdAt: "2026-05-13T16:00:00",
  },
];

export default function AnnouncementsPage() {
  const [items, setItems] = useState<Announcement[]>(SEED);
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  function post() {
    if (!title.trim() || !content.trim()) return;
    const a: Announcement = {
      id: `a-${Date.now()}`,
      title: title.trim(),
      content: content.trim(),
      authorId: currentUser.id,
      authorName: currentUser.displayName,
      authorInitial: currentUser.initials,
      createdAt: new Date().toISOString(),
    };
    setItems((prev) => [a, ...prev]);
    setTitle("");
    setContent("");
    setOpen(false);
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-xl font-semibold text-white">Announcements</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Team-wide updates and news
          </p>
        </div>
        <Button
          size="sm"
          className="bg-indigo-600 hover:bg-indigo-700 text-white gap-2"
          onClick={() => setOpen(true)}
        >
          <Plus size={14} />
          New Announcement
        </Button>
      </div>

      {/* Feed */}
      <div className="space-y-4">
        {items.map((a) => (
          <div
            key={a.id}
            className="bg-slate-900 border border-slate-800 rounded-xl p-5"
          >
            <div className="flex items-start gap-3">
              <div
                className={cn(
                  "h-8 w-8 rounded-full flex items-center justify-center text-xs font-semibold text-white shrink-0 mt-0.5",
                  getUserInitialColor(a.authorInitial)
                )}
              >
                {a.authorInitial}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-white">
                  {a.title}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {a.authorName} ·{" "}
                  {formatDistanceToNow(parseISO(a.createdAt), {
                    addSuffix: true,
                  })}
                </p>
                <p className="text-sm text-slate-400 mt-3 leading-relaxed">
                  {a.content}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* New Announcement Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-md">
          <DialogHeader>
            <DialogTitle className="text-white flex items-center gap-2">
              <Megaphone size={16} className="text-amber-400" />
              New Announcement
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            <div className="space-y-1.5">
              <Label className="text-slate-300 text-sm">Title</Label>
              <Input
                placeholder="What's the headline?"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-slate-300 text-sm">Content</Label>
              <Textarea
                placeholder="Share the details with your team…"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={5}
                className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 resize-none"
              />
            </div>
            <div className="flex gap-2 pt-1">
              <Button
                onClick={post}
                className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white"
              >
                Post Announcement
              </Button>
              <Button
                variant="outline"
                onClick={() => setOpen(false)}
                className="border-slate-700 text-slate-300 hover:bg-slate-800"
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
