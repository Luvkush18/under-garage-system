"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { CheckSquare, Megaphone, Plus, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { currentUser } from "@/lib/fakeUser";
import { cn } from "@/lib/utils";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

const todayTasks = [
  { id: "t1", title: "PropertyHub pricing strategy", done: false },
  { id: "t2", title: "Review investor deck slides", done: true },
  { id: "t3", title: "Follow up with Raj Mehta (demo)", done: false },
];

const latestAnnouncements = [
  {
    id: "a1",
    title: "MVP Demo Ready",
    author: "Luvkush",
    time: "2 hours ago",
    preview: "The first version of PropertyHub is ready for internal demo.",
  },
  {
    id: "a2",
    title: "Backend deployed to staging",
    author: "Manas",
    time: "5 hours ago",
    preview: "All API endpoints are live on the staging environment.",
  },
];

const recentMeetings = [
  {
    id: "m1",
    title: "Weekly Product Sync",
    date: "17 May 2026",
    time: "10:00 AM",
    snippet: "Reviewed Q2 roadmap and pricing decisions.",
  },
  {
    id: "m2",
    title: "Investor Prep Call",
    date: "15 May 2026",
    time: "3:00 PM",
    snippet: "Rehearsed pitch deck and Q&A responses.",
  },
];

const activityFeed = [
  {
    id: "f1",
    text: "Manas added a meeting",
    sub: "Tech Architecture Review · 12 May 2026",
    time: "2d ago",
    color: "bg-violet-600",
    initial: "M",
  },
  {
    id: "f2",
    text: "Aditya posted an announcement",
    sub: "3 new leads from LinkedIn",
    time: "1d ago",
    color: "bg-emerald-600",
    initial: "A",
  },
  {
    id: "f3",
    text: "Luvkush completed a task",
    sub: "Investor deck update",
    time: "3d ago",
    color: "bg-indigo-600",
    initial: "L",
  },
  {
    id: "f4",
    text: "Manas added a lead",
    sub: "Sunita Properties — Pune",
    time: "4d ago",
    color: "bg-violet-600",
    initial: "M",
  },
  {
    id: "f5",
    text: "Aditya added a note",
    sub: "Sales Playbook Draft",
    time: "4d ago",
    color: "bg-emerald-600",
    initial: "A",
  },
];

export default function HomePage() {
  const [tasks, setTasks] = useState(todayTasks);
  const [greeting, setGreeting] = useState(getGreeting());

  useEffect(() => {
    const timer = setInterval(() => setGreeting(getGreeting()), 60000);
    return () => clearInterval(timer);
  }, []);

  function toggleTask(id: string) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }

  const doneCount = tasks.filter((t) => t.done).length;

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <p className="text-slate-500 text-sm mb-1">
            {new Date().toLocaleDateString("en-IN", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
          <h1 className="text-2xl font-semibold text-white">
            {greeting}, {currentUser.displayName} 👋
          </h1>
        </div>
        <div className="flex gap-2">
          <Link href="/tasks">
            <Button
              size="sm"
              className="bg-indigo-600 hover:bg-indigo-700 text-white gap-2"
            >
              <Plus size={14} />
              New Task
            </Button>
          </Link>
          <Link href="/announcements">
            <Button
              size="sm"
              variant="outline"
              className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white gap-2"
            >
              <Plus size={14} />
              Announcement
            </Button>
          </Link>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {/* Today's Tasks */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <CheckSquare size={16} className="text-indigo-400" />
            <span className="text-sm font-medium text-slate-300">
              Today&apos;s Tasks
            </span>
            <Badge
              variant="secondary"
              className="ml-auto bg-slate-800 text-slate-400 text-xs"
            >
              {doneCount}/{tasks.length}
            </Badge>
          </div>
          <div className="space-y-3">
            {tasks.map((task) => (
              <div key={task.id} className="flex items-start gap-2.5">
                <Checkbox
                  id={task.id}
                  checked={task.done}
                  onCheckedChange={() => toggleTask(task.id)}
                  className="mt-0.5 border-slate-600 data-[state=checked]:bg-indigo-600 data-[state=checked]:border-indigo-600"
                />
                <label
                  htmlFor={task.id}
                  className={cn(
                    "text-sm leading-snug cursor-pointer select-none",
                    task.done
                      ? "line-through text-slate-600"
                      : "text-slate-300"
                  )}
                >
                  {task.title}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Latest Announcements */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <Megaphone size={16} className="text-amber-400" />
            <span className="text-sm font-medium text-slate-300">
              Latest Announcements
            </span>
          </div>
          <div className="space-y-4">
            {latestAnnouncements.map((a) => (
              <div key={a.id}>
                <p className="text-sm font-medium text-white">{a.title}</p>
                <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">
                  {a.preview}
                </p>
                <p className="text-xs text-slate-600 mt-1">
                  {a.author} · {a.time}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Meetings */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <Check size={16} className="text-emerald-400" />
            <span className="text-sm font-medium text-slate-300">
              Recent Meetings
            </span>
          </div>
          <div className="space-y-4">
            {recentMeetings.map((m) => (
              <div key={m.id}>
                <p className="text-sm font-medium text-white">{m.title}</p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {m.date} · {m.time}
                </p>
                <p className="text-xs text-slate-600 mt-1 line-clamp-1">
                  {m.snippet}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Activity Feed */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5">
        <h2 className="text-sm font-semibold text-slate-300 mb-4 uppercase tracking-wider">
          Team Activity
        </h2>
        <div className="space-y-4">
          {activityFeed.map((item) => (
            <div key={item.id} className="flex items-start gap-3">
              <div
                className={cn(
                  "h-7 w-7 rounded-full flex items-center justify-center text-xs font-semibold text-white shrink-0 mt-0.5",
                  item.color
                )}
              >
                {item.initial}
              </div>
              <div>
                <p className="text-sm text-slate-300">{item.text}</p>
                <p className="text-xs text-slate-500 mt-0.5">{item.sub}</p>
              </div>
              <span className="text-xs text-slate-600 ml-auto shrink-0">
                {item.time}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
