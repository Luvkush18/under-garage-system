"use client";

import { useState } from "react";
import { Plus, StickyNote } from "lucide-react";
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
import { cn } from "@/lib/utils";
import { format, parseISO } from "date-fns";

interface Note {
  id: string;
  title: string;
  content: string;
  authorId: string;
  authorName: string;
  authorInitial: string;
  date: string; // YYYY-MM-DD
}

const SEED: Note[] = [
  {
    id: "n1",
    title: "Property Aggregation Idea",
    content:
      "What if we built a Magicbricks competitor but focused only on commercial properties? The commercial segment is completely underserved. No one has clean UX for industrial warehouses, office spaces, and retail shops in tier-2 cities. We could own that niche before the big players notice.\n\nKey differentiator: a clean, fast search with proper filters for sq ft, floor, parking, power backup. And a landlord dashboard where they manage multiple properties without friction.",
    authorId: "1",
    authorName: "Luvkush",
    authorInitial: "L",
    date: "2026-05-17",
  },
  {
    id: "n2",
    title: "API Monetization Strategy",
    content:
      "Three potential revenue streams we haven't fully explored:\n\n1. API access for brokers — they pay per 1,000 listing queries. Could be ₹2-5/query.\n2. Subscription for premium listing visibility — ₹999/mo for landlords.\n3. Lead generation fees — ₹500 per verified tenant lead sent to landlord.\n\nThe API model is interesting because it turns us into an infrastructure layer. Worth prototyping.",
    authorId: "2",
    authorName: "Manas",
    authorInitial: "M",
    date: "2026-05-15",
  },
  {
    id: "n3",
    title: "Sales Playbook Draft",
    content:
      "Opening script for cold calls to property dealers:\n\n1. Mention a specific pain point: 'Do you manage multiple properties from multiple WhatsApp groups?'\n2. Lead with the time saving angle, not features.\n3. Offer a free 30-day trial — don't ask for money in call #1.\n4. Always get a specific next step: 'Can we do a quick 10-min demo on Thursday at 3pm?'\n\nDealbreakers that lose deals: asking for 'any time that works', generic demo, not knowing their city/property type.",
    authorId: "3",
    authorName: "Aditya",
    authorInitial: "A",
    date: "2026-05-14",
  },
  {
    id: "n4",
    title: "Competitor Analysis Notes",
    content:
      "NoBroker: Strong in residential, weak in commercial. Their UX for property managers is clunky. No bulk management.\n\n99acres: High traffic but terrible product. Landlords complain about fake leads and poor filters.\n\nMagicbricks: Better design but same problems. Dominated by brokers, not landlords.\n\nOur window: Go direct to landlords with a clean SaaS product. They've been ignored by everyone. Even basic features like bulk listing, lead tracking, and a unified inbox would be a win.",
    authorId: "1",
    authorName: "Luvkush",
    authorInitial: "L",
    date: "2026-05-12",
  },
  {
    id: "n5",
    title: "Tech Debt to Address Pre-Launch",
    content:
      "Before we go live with beta customers:\n\n1. Fix the auth flow — current session handling breaks on mobile browsers.\n2. Add proper error boundaries in the frontend — right now errors crash the whole page.\n3. Optimize the listing search query — doing a full table scan right now, need indexes.\n4. Set up basic monitoring — at minimum, error alerts to Slack.\n5. Add rate limiting to the API — we're exposed to abuse without it.\n\nNone of this is optional. Ship clean or don't ship.",
    authorId: "2",
    authorName: "Manas",
    authorInitial: "M",
    date: "2026-05-10",
  },
];

function formatDate(d: string) {
  return format(parseISO(d), "dd MMM yyyy");
}

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>(SEED);
  const [addOpen, setAddOpen] = useState(false);
  const [viewNote, setViewNote] = useState<Note | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  // New note form
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");

  function saveNote() {
    if (!newTitle.trim() || !newContent.trim()) return;
    const note: Note = {
      id: `n-${Date.now()}`,
      title: newTitle.trim(),
      content: newContent.trim(),
      authorId: currentUser.id,
      authorName: currentUser.displayName,
      authorInitial: currentUser.initials,
      date: format(new Date(), "yyyy-MM-dd"),
    };
    setNotes((prev) => [note, ...prev]);
    setNewTitle("");
    setNewContent("");
    setAddOpen(false);
  }

  function openNote(note: Note) {
    setViewNote(note);
    setEditTitle(note.title);
    setEditContent(note.content);
    setIsEditing(false);
  }

  function saveEditedNote() {
    if (!viewNote) return;
    const updated = { ...viewNote, title: editTitle, content: editContent };
    setViewNote(updated);
    setNotes((prev) => prev.map((n) => (n.id === updated.id ? updated : n)));
    setIsEditing(false);
  }

  const isOwn = viewNote?.authorId === currentUser.id;

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-xl font-semibold text-white">Business Ideas</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Shared idea board for the team
          </p>
        </div>
        <Button
          size="sm"
          className="bg-indigo-600 hover:bg-indigo-700 text-white gap-2"
          onClick={() => setAddOpen(true)}
        >
          <Plus size={14} />
          New Note
        </Button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-3 gap-4">
        {notes.map((note) => (
          <div
            key={note.id}
            onClick={() => openNote(note)}
            className="bg-slate-900 border border-slate-800 rounded-xl p-5 cursor-pointer hover:border-slate-700 hover:bg-slate-900/80 transition-all flex flex-col"
          >
            <div className="flex items-start gap-2 mb-3">
              <StickyNote size={14} className="text-amber-400 mt-0.5 shrink-0" />
              <h3 className="text-sm font-semibold text-white leading-snug">
                {note.title}
              </h3>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed line-clamp-3 flex-1">
              {note.content}
            </p>
            <div className="flex items-center gap-2 mt-4 pt-3 border-t border-slate-800">
              <div
                className={cn(
                  "h-5 w-5 rounded-full flex items-center justify-center text-xs font-semibold text-white shrink-0",
                  getUserInitialColor(note.authorInitial)
                )}
              >
                {note.authorInitial}
              </div>
              <span className="text-xs text-slate-600">
                {note.authorName} · {formatDate(note.date)}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Add Note Dialog */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-white flex items-center gap-2">
              <StickyNote size={16} className="text-amber-400" />
              New Note
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            <div className="space-y-1.5">
              <Label className="text-slate-300 text-sm">Title</Label>
              <Input
                placeholder="Give your idea a name"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-slate-300 text-sm">Content</Label>
              <Textarea
                placeholder="Describe the idea in detail…"
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                rows={8}
                className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 resize-none"
              />
            </div>
            <div className="flex gap-2 pt-1">
              <Button
                onClick={saveNote}
                className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white"
              >
                Save Note
              </Button>
              <Button
                variant="outline"
                onClick={() => setAddOpen(false)}
                className="border-slate-700 text-slate-300 hover:bg-slate-800"
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* View/Edit Note Dialog */}
      {viewNote && (
        <Dialog
          open={!!viewNote}
          onOpenChange={(open) => !open && setViewNote(null)}
        >
          <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-white text-base pr-4">
                {isEditing ? (
                  <Input
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="bg-slate-800 border-slate-700 text-white"
                  />
                ) : (
                  viewNote.title
                )}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className={cn(
                      "h-6 w-6 rounded-full flex items-center justify-center text-xs font-semibold text-white",
                      getUserInitialColor(viewNote.authorInitial)
                    )}
                  >
                    {viewNote.authorInitial}
                  </div>
                  <span className="text-xs text-slate-500">
                    {viewNote.authorName} · {formatDate(viewNote.date)}
                  </span>
                </div>
                {isOwn && !isEditing && (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="text-xs text-indigo-400 hover:text-indigo-300"
                  >
                    Edit
                  </button>
                )}
              </div>

              {isEditing ? (
                <Textarea
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                  rows={10}
                  className="bg-slate-800 border-slate-700 text-white resize-none"
                />
              ) : (
                <div className="text-sm text-slate-400 leading-relaxed whitespace-pre-wrap max-h-[400px] overflow-y-auto">
                  {viewNote.content}
                </div>
              )}

              {isEditing && (
                <div className="flex gap-2">
                  <Button
                    onClick={saveEditedNote}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white"
                  >
                    Save
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setIsEditing(false)}
                    className="border-slate-700 text-slate-300"
                  >
                    Cancel
                  </Button>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
