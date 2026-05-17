"use client";

import { useState } from "react";
import { Plus, CalendarDays, Clock } from "lucide-react";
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

interface Meeting {
  id: string;
  date: string; // YYYY-MM-DD
  time: string; // e.g. "3:30 PM"
  agenda: string;
  notes: string;
  addedById: string;
  addedByName: string;
  addedByInitial: string;
}

function formatDate(d: string) {
  return format(parseISO(d), "dd MMM yyyy");
}

const SEED: Meeting[] = [
  {
    id: "m1",
    date: "2026-05-17",
    time: "10:00 AM",
    agenda:
      "Weekly Product Sync — Q2 roadmap review, pricing decision, staging demo walkthrough.",
    notes:
      "Reviewed Q2 roadmap. Decided on freemium pricing at ₹999/mo for Pro tier. Manas demoed the staging API. Action items: Luvkush to update pitch deck, Aditya to close 2 beta customers by May 31.",
    addedById: "1",
    addedByName: "Luvkush",
    addedByInitial: "L",
  },
  {
    id: "m2",
    date: "2026-05-15",
    time: "3:00 PM",
    agenda:
      "Investor Prep Call — Rehearse pitch deck, Q&A practice, identify weak points.",
    notes:
      "Rehearsed full pitch. Weak points: market size slide needs stronger data, competition slide too generic. Luvkush to fix before Friday.",
    addedById: "3",
    addedByName: "Aditya",
    addedByInitial: "A",
  },
  {
    id: "m3",
    date: "2026-05-12",
    time: "11:30 AM",
    agenda:
      "Tech Architecture Review — Finalize database schema, API structure, and deployment strategy.",
    notes:
      "Finalized Supabase schema. Agreed on REST API with RLS policies for auth. Vercel for hosting. Manas to complete backend by 17 May.",
    addedById: "2",
    addedByName: "Manas",
    addedByInitial: "M",
  },
  {
    id: "m4",
    date: "2026-05-10",
    time: "2:00 PM",
    agenda:
      "Customer Discovery Debrief — Share learnings from 5 dealer interviews, identify patterns.",
    notes:
      "Key insight: dealers want offline sync and PDF export. Pain point is managing multiple properties from one dashboard. Will influence v1 feature set.",
    addedById: "1",
    addedByName: "Luvkush",
    addedByInitial: "L",
  },
];

export default function MeetingsPage() {
  const [meetings, setMeetings] = useState<Meeting[]>(SEED);
  const [addOpen, setAddOpen] = useState(false);
  const [detailMeeting, setDetailMeeting] = useState<Meeting | null>(null);

  // Form state
  const [newDate, setNewDate] = useState("");
  const [newTime, setNewTime] = useState("");
  const [newAgenda, setNewAgenda] = useState("");
  const [newNotes, setNewNotes] = useState("");

  // Edit state (for own meetings in detail view)
  const [editNotes, setEditNotes] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  function saveMeeting() {
    if (!newDate || !newAgenda.trim()) return;
    const m: Meeting = {
      id: `m-${Date.now()}`,
      date: newDate,
      time: newTime.trim() || "TBD",
      agenda: newAgenda.trim(),
      notes: newNotes.trim(),
      addedById: currentUser.id,
      addedByName: currentUser.displayName,
      addedByInitial: currentUser.initials,
    };
    setMeetings((prev) =>
      [m, ...prev].sort((a, b) => b.date.localeCompare(a.date))
    );
    setNewDate("");
    setNewTime("");
    setNewAgenda("");
    setNewNotes("");
    setAddOpen(false);
  }

  function openDetail(m: Meeting) {
    setDetailMeeting(m);
    setEditNotes(m.notes);
    setIsEditing(false);
  }

  function saveDetailNotes() {
    if (!detailMeeting) return;
    const updated = { ...detailMeeting, notes: editNotes };
    setDetailMeeting(updated);
    setMeetings((prev) => prev.map((m) => (m.id === updated.id ? updated : m)));
    setIsEditing(false);
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-xl font-semibold text-white">Meetings</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Agenda and discussion log
          </p>
        </div>
        <Button
          size="sm"
          className="bg-indigo-600 hover:bg-indigo-700 text-white gap-2"
          onClick={() => setAddOpen(true)}
        >
          <Plus size={14} />
          Add Meeting
        </Button>
      </div>

      {/* Meeting cards */}
      <div className="space-y-4">
        {meetings.map((m) => (
          <div
            key={m.id}
            onClick={() => openDetail(m)}
            className="bg-slate-900 border border-slate-800 rounded-xl p-5 cursor-pointer hover:border-slate-700 transition-colors"
          >
            <div className="flex items-start gap-4">
              {/* Date block */}
              <div className="shrink-0 bg-slate-800 rounded-lg px-3 py-2 text-center min-w-[64px]">
                <p className="text-xs text-slate-500">
                  {format(parseISO(m.date), "MMM")}
                </p>
                <p className="text-xl font-bold text-white">
                  {format(parseISO(m.date), "dd")}
                </p>
                <p className="text-xs text-slate-500">
                  {format(parseISO(m.date), "yyyy")}
                </p>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <Clock size={12} className="text-slate-500" />
                  <span className="text-xs text-slate-500">{m.time}</span>
                </div>
                <p className="text-sm font-medium text-white line-clamp-2 mb-2">
                  {m.agenda}
                </p>
                <div className="flex items-center gap-2">
                  <div
                    className={cn(
                      "h-5 w-5 rounded-full flex items-center justify-center text-xs font-semibold text-white",
                      getUserInitialColor(m.addedByInitial)
                    )}
                  >
                    {m.addedByInitial}
                  </div>
                  <span className="text-xs text-slate-500">
                    Added by {m.addedByName}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Meeting Dialog */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-md">
          <DialogHeader>
            <DialogTitle className="text-white flex items-center gap-2">
              <CalendarDays size={16} className="text-indigo-400" />
              Add Meeting
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-slate-300 text-sm">Date</Label>
                <Input
                  type="date"
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="bg-slate-800 border-slate-700 text-white [color-scheme:dark]"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-slate-300 text-sm">Time</Label>
                <Input
                  placeholder="e.g. 3:30 PM"
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-slate-300 text-sm">Agenda</Label>
              <Textarea
                placeholder="What will be discussed?"
                value={newAgenda}
                onChange={(e) => setNewAgenda(e.target.value)}
                rows={3}
                className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 resize-none"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-slate-300 text-sm">
                Discussion notes{" "}
                <span className="text-slate-600">(optional)</span>
              </Label>
              <Textarea
                placeholder="Notes, decisions, action items…"
                value={newNotes}
                onChange={(e) => setNewNotes(e.target.value)}
                rows={3}
                className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 resize-none"
              />
            </div>
            <div className="flex gap-2 pt-1">
              <Button
                onClick={saveMeeting}
                className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white"
              >
                Save Meeting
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

      {/* Detail Dialog */}
      {detailMeeting && (
        <Dialog
          open={!!detailMeeting}
          onOpenChange={(open) => !open && setDetailMeeting(null)}
        >
          <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-white text-base">
                Meeting Details
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-2">
              <div className="flex gap-3 text-sm text-slate-400">
                <span className="flex items-center gap-1.5">
                  <CalendarDays size={13} className="text-slate-500" />
                  {formatDate(detailMeeting.date)}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock size={13} className="text-slate-500" />
                  {detailMeeting.time}
                </span>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1.5">
                  Agenda
                </p>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {detailMeeting.agenda}
                </p>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Discussion Notes
                  </p>
                  {detailMeeting.addedById === currentUser.id && !isEditing && (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="text-xs text-indigo-400 hover:text-indigo-300"
                    >
                      Edit
                    </button>
                  )}
                </div>
                {isEditing ? (
                  <div className="space-y-2">
                    <Textarea
                      value={editNotes}
                      onChange={(e) => setEditNotes(e.target.value)}
                      rows={4}
                      className="bg-slate-800 border-slate-700 text-white resize-none"
                    />
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={saveDetailNotes}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white"
                      >
                        Save
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setIsEditing(false)}
                        className="border-slate-700 text-slate-300"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {detailMeeting.notes || (
                      <span className="text-slate-600 italic">
                        No notes added.
                      </span>
                    )}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-2 pt-1 border-t border-slate-800">
                <div
                  className={cn(
                    "h-6 w-6 rounded-full flex items-center justify-center text-xs font-semibold text-white",
                    getUserInitialColor(detailMeeting.addedByInitial)
                  )}
                >
                  {detailMeeting.addedByInitial}
                </div>
                <span className="text-xs text-slate-500">
                  Added by {detailMeeting.addedByName}
                </span>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
