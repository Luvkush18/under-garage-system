"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getUserInitialColor } from "@/lib/fakeUser";
import { cn } from "@/lib/utils";
import { format, parseISO } from "date-fns";

type CheckItem = { id: string; text: string; done: boolean };
type Status = "In Progress" | "Done" | "Pending";

interface Task {
  id: string;
  ownerId: string;
  title: string;
  description: string;
  checklist: CheckItem[];
  status: Status;
  createdDate: string;
  assignedById?: string;
  assignedByName?: string;
}

const SEED_TASKS: Task[] = [
  {
    id: "1", ownerId: "1",
    title: "Set up marketing website",
    description: "Build and launch the PropertyHub marketing landing page with pricing, features, and waitlist signup.",
    checklist: [
      { id: "c1", text: "Design homepage wireframe", done: true },
      { id: "c2", text: "Write hero section copy", done: true },
      { id: "c3", text: "Set up Framer / Webflow", done: true },
      { id: "c4", text: "Add pricing section", done: false },
      { id: "c5", text: "Launch and share link", done: false },
    ],
    status: "In Progress", createdDate: "2026-05-15",
  },
  {
    id: "2", ownerId: "1",
    title: "Investor deck update",
    description: "Update the pitch deck with latest traction numbers, updated TAM/SAM/SOM analysis, and new product screenshots.",
    checklist: [
      { id: "c6", text: "Update traction slide", done: true },
      { id: "c7", text: "Revise market size numbers", done: true },
      { id: "c8", text: "Add product screenshots", done: true },
      { id: "c9", text: "Proofread entire deck", done: true },
      { id: "c10", text: "Share with team for review", done: true },
    ],
    status: "Done", createdDate: "2026-05-12",
  },
  {
    id: "3", ownerId: "1",
    title: "PropertyHub pricing strategy",
    description: "Define pricing tiers for PropertyHub — Free, Pro, and Enterprise. Research competitor pricing.",
    checklist: [
      { id: "c11", text: "Research NoBroker pricing", done: true },
      { id: "c12", text: "Draft 3 pricing tiers", done: false },
      { id: "c13", text: "Get team feedback", done: false },
    ],
    status: "In Progress", createdDate: "2026-05-17",
  },
  {
    id: "4", ownerId: "2",
    title: "Backend API for property listings",
    description: "Build the REST API for property listing CRUD operations with Supabase as the backend.",
    checklist: [
      { id: "c14", text: "Design database schema", done: true },
      { id: "c15", text: "Create Supabase tables", done: true },
      { id: "c16", text: "Build listing endpoints", done: false },
      { id: "c17", text: "Write API documentation", done: false },
    ],
    status: "In Progress", createdDate: "2026-05-14",
  },
  {
    id: "5", ownerId: "2",
    title: "Database schema review",
    description: "Review and finalize the Supabase database schema before the backend team starts building.",
    checklist: [
      { id: "c18", text: "Review all table definitions", done: true },
      { id: "c19", text: "Add missing indexes", done: true },
      { id: "c20", text: "Document relations", done: true },
    ],
    status: "Done", createdDate: "2026-05-10",
  },
  {
    id: "6", ownerId: "2",
    title: "Set up CI/CD pipeline",
    description: "Configure GitHub Actions for automated testing, linting, and deployment to Vercel on every push to main.",
    checklist: [
      { id: "c21", text: "Create GitHub Actions workflow", done: true },
      { id: "c22", text: "Add ESLint + TypeScript checks", done: false },
      { id: "c23", text: "Configure Vercel deployment hook", done: false },
      { id: "c24", text: "Test end-to-end deploy", done: false },
    ],
    status: "Pending", createdDate: "2026-05-16",
  },
  {
    id: "7", ownerId: "3",
    title: "Customer discovery interviews",
    description: "Conduct 10 customer discovery interviews with property dealers and landlords to validate the product idea.",
    checklist: [
      { id: "c25", text: "Create interview script", done: true },
      { id: "c26", text: "Reach out to 15 contacts", done: false },
      { id: "c27", text: "Complete 5 interviews", done: false },
      { id: "c28", text: "Complete remaining 5", done: false },
      { id: "c29", text: "Summarize findings", done: false },
    ],
    status: "In Progress", createdDate: "2026-05-16",
  },
  {
    id: "8", ownerId: "3",
    title: "Close 2 beta customers",
    description: "Convert 2 warm leads into paying beta customers before end of May. Offer 3-month free trial.",
    checklist: [
      { id: "c30", text: "Identify top 5 warm leads", done: true },
      { id: "c31", text: "Send personalised pitch emails", done: true },
      { id: "c32", text: "Schedule demo calls", done: false },
      { id: "c33", text: "Close deal 1", done: false },
      { id: "c34", text: "Close deal 2", done: false },
    ],
    status: "In Progress", createdDate: "2026-05-15",
  },
];

const statusColors: Record<Status, string> = {
  "In Progress": "bg-amber-500/15 text-amber-400 border-amber-500/30",
  "Done": "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  "Pending": "bg-slate-500/15 text-slate-400 border-slate-500/30",
};

function formatDate(d: string) {
  return format(parseISO(d), "dd MMM yyyy");
}

const TABS = ["My Tasks", "Team"];

const TEAM_MEMBERS = [
  { id: "2", name: "Manas", initial: "M", color: "bg-violet-600", role: "Tech & Backend" },
  { id: "3", name: "Aditya", initial: "A", color: "bg-emerald-600", role: "Sales & BD" },
];

interface TaskCardProps {
  task: Task;
  onClick: () => void;
  readOnly?: boolean;
}

function TaskCard({ task, onClick }: TaskCardProps) {
  const done = task.checklist.filter((c) => c.done).length;
  const total = task.checklist.length;
  return (
    <div
      onClick={onClick}
      className="bg-slate-900 border border-slate-800 rounded-xl p-4 cursor-pointer hover:border-slate-700 hover:bg-slate-900/80 transition-all"
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="text-sm font-semibold text-white leading-snug">{task.title}</h3>
        <Badge className={cn("text-xs shrink-0 border font-semibold", statusColors[task.status])} variant="outline">
          {task.status}
        </Badge>
      </div>
      <p className="text-xs text-slate-500 line-clamp-2 mb-3 leading-relaxed">{task.description}</p>
      {total > 0 && (
        <div className="mb-3">
          <div className="flex justify-between text-xs text-slate-500 mb-1 font-medium">
            <span>Progress</span>
            <span>{done}/{total}</span>
          </div>
          <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-500 rounded-full transition-all"
              style={{ width: total ? `${(done / total) * 100}%` : "0%" }}
            />
          </div>
        </div>
      )}
      <div className="flex items-center justify-between mt-1">
        <p className="text-xs text-slate-600 font-medium">{formatDate(task.createdDate)}</p>
        {task.assignedByName && (
          <span className="text-xs text-violet-400 font-semibold">
            ↑ by {task.assignedByName}
          </span>
        )}
      </div>
    </div>
  );
}

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>(SEED_TASKS);
  const [activeTab, setActiveTab] = useState(0);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [detailTask, setDetailTask] = useState<Task | null>(null);
  const [addOpen, setAddOpen] = useState(false);

  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newStatus, setNewStatus] = useState<Status>("In Progress");
  const [newCheckInput, setNewCheckInput] = useState("");
  const [newCheckItems, setNewCheckItems] = useState<CheckItem[]>([]);

  // Assign task state
  const [assignOpen, setAssignOpen] = useState(false);
  const [assignTo, setAssignTo] = useState("2");
  const [assignTitle, setAssignTitle] = useState("");
  const [assignDesc, setAssignDesc] = useState("");
  const [assignCheckInput, setAssignCheckInput] = useState("");
  const [assignCheckItems, setAssignCheckItems] = useState<CheckItem[]>([]);

  const myTasks = tasks.filter((t) => {
    const ownerMatch = t.ownerId === "1";
    const dateMatch = selectedDate
      ? t.createdDate === format(selectedDate, "yyyy-MM-dd")
      : true;
    return ownerMatch && dateMatch;
  });

  function addCheckItem() {
    if (!newCheckInput.trim()) return;
    setNewCheckItems((p) => [...p, { id: `ci-${Date.now()}`, text: newCheckInput.trim(), done: false }]);
    setNewCheckInput("");
  }

  function saveTask() {
    if (!newTitle.trim()) return;
    const task: Task = {
      id: `t-${Date.now()}`,
      ownerId: "1",
      title: newTitle.trim(),
      description: newDesc.trim(),
      checklist: newCheckItems,
      status: newStatus,
      createdDate: format(new Date(), "yyyy-MM-dd"),
    };
    setTasks((p) => [task, ...p]);
    setAddOpen(false);
    setNewTitle(""); setNewDesc(""); setNewCheckItems([]); setNewStatus("In Progress");
  }

  function addAssignCheckItem() {
    if (!assignCheckInput.trim()) return;
    setAssignCheckItems((p) => [...p, { id: `aci-${Date.now()}`, text: assignCheckInput.trim(), done: false }]);
    setAssignCheckInput("");
  }

  function saveAssignedTask() {
    if (!assignTitle.trim()) return;
    const assignee = TEAM_MEMBERS.find((m) => m.id === assignTo) ?? TEAM_MEMBERS[0];
    const task: Task = {
      id: `t-${Date.now()}`,
      ownerId: assignee.id,
      title: assignTitle.trim(),
      description: assignDesc.trim(),
      checklist: assignCheckItems,
      status: "Pending",
      createdDate: format(new Date(), "yyyy-MM-dd"),
      assignedById: "1",
      assignedByName: "Luvkush",
    };
    setTasks((p) => [task, ...p]);
    setAssignOpen(false);
    setAssignTitle(""); setAssignDesc(""); setAssignCheckItems([]); setAssignTo("2");
  }

  function toggleDetailCheck(itemId: string) {
    if (!detailTask || detailTask.ownerId !== "1") return;
    const updated = { ...detailTask, checklist: detailTask.checklist.map((c) => c.id === itemId ? { ...c, done: !c.done } : c) };
    setDetailTask(updated);
    setTasks((p) => p.map((t) => t.id === updated.id ? updated : t));
  }

  function toggleDetailStatus() {
    if (!detailTask || detailTask.ownerId !== "1") return;
    const next: Status = detailTask.status === "Done" ? "In Progress" : "Done";
    const updated = { ...detailTask, status: next };
    setDetailTask(updated);
    setTasks((p) => p.map((t) => t.id === updated.id ? updated : t));
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-bold text-white tracking-tight">Tasks</h1>
        {activeTab === 0 && (
          <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700 text-white gap-2 font-semibold" onClick={() => setAddOpen(true)}>
            <Plus size={14} /> Add Task
          </Button>
        )}
        {activeTab === 1 && (
          <Button size="sm" className="bg-violet-600 hover:bg-violet-700 text-white gap-2 font-semibold" onClick={() => setAssignOpen(true)}>
            <Plus size={14} /> Assign Task
          </Button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 border-b border-slate-800">
        {TABS.map((tab, i) => (
          <button
            key={i}
            onClick={() => setActiveTab(i)}
            className={cn(
              "px-5 py-2.5 text-sm font-semibold rounded-t-md border-b-2 transition-colors -mb-px",
              activeTab === i
                ? "border-indigo-500 text-white bg-slate-900"
                : "border-transparent text-slate-500 hover:text-slate-300"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* MY TASKS TAB */}
      {activeTab === 0 && (
        <div className="flex gap-6">
          <div className="flex-1">
            {myTasks.length === 0 ? (
              <div className="text-center py-16 text-slate-600">
                <p className="text-sm font-medium">No tasks found.</p>
                {selectedDate && <p className="text-xs mt-1">Try clearing the date filter.</p>}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                {myTasks.map((task) => (
                  <TaskCard key={task.id} task={task} onClick={() => setDetailTask(task)} />
                ))}
              </div>
            )}
          </div>

          {/* Calendar */}
          <div className="w-[280px] shrink-0">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
              <p className="text-xs font-semibold text-slate-400 mb-3 uppercase tracking-widest">Filter by Date</p>
              <Calendar mode="single" selected={selectedDate} onSelect={setSelectedDate} className="rounded-md" />
              {selectedDate && (
                <div className="mt-3 pt-3 border-t border-slate-800">
                  <p className="text-xs text-slate-400 mb-2 font-medium">
                    Showing: <span className="text-white font-semibold">{format(selectedDate, "dd MMM yyyy")}</span>
                  </p>
                  <button onClick={() => setSelectedDate(undefined)} className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold underline">
                    Clear filter
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TEAM TAB */}
      {activeTab === 1 && (
        <div className="grid grid-cols-2 gap-6">
          {TEAM_MEMBERS.map((member) => {
            const memberTasks = tasks.filter((t) => t.ownerId === member.id);
            const inProgress = memberTasks.filter((t) => t.status === "In Progress").length;
            const done = memberTasks.filter((t) => t.status === "Done").length;
            return (
              <div key={member.id}>
                {/* Member header */}
                <div className="flex items-center gap-3 mb-4 pb-4 border-b border-slate-800">
                  <div className={cn("h-10 w-10 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0", member.color)}>
                    {member.initial}
                  </div>
                  <div>
                    <p className="font-bold text-white text-base">{member.name}</p>
                    <p className="text-xs text-slate-500 font-medium">{member.role}</p>
                  </div>
                  <div className="ml-auto flex gap-2">
                    <span className="text-xs bg-amber-500/15 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded-full font-semibold">
                      {inProgress} active
                    </span>
                    <span className="text-xs bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full font-semibold">
                      {done} done
                    </span>
                  </div>
                </div>

                {/* Their tasks */}
                <div className="space-y-3">
                  {memberTasks.length === 0 ? (
                    <p className="text-sm text-slate-600 py-8 text-center font-medium">No tasks yet.</p>
                  ) : (
                    memberTasks.map((task) => (
                      <div
                        key={task.id}
                        onClick={() => setDetailTask(task)}
                        className="bg-slate-900 border border-slate-800 rounded-xl p-4 cursor-pointer hover:border-slate-700 transition-all"
                      >
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h3 className="text-sm font-semibold text-white leading-snug">{task.title}</h3>
                          <Badge className={cn("text-xs shrink-0 border font-semibold", statusColors[task.status])} variant="outline">
                            {task.status}
                          </Badge>
                        </div>
                        <p className="text-xs text-slate-500 line-clamp-2 mb-3 leading-relaxed">{task.description}</p>

                        {/* Full checklist preview */}
                        <div className="space-y-1.5 mb-3">
                          {task.checklist.map((item) => (
                            <div key={item.id} className="flex items-center gap-2">
                              <div className={cn(
                                "h-3.5 w-3.5 rounded-sm border flex items-center justify-center shrink-0",
                                item.done ? "bg-indigo-600 border-indigo-600" : "border-slate-600"
                              )}>
                                {item.done && (
                                  <svg className="h-2.5 w-2.5 text-white" viewBox="0 0 12 12" fill="none">
                                    <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                  </svg>
                                )}
                              </div>
                              <span className={cn(
                                "text-xs leading-none",
                                item.done ? "line-through text-slate-600" : "text-slate-400"
                              )}>
                                {item.text}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="flex items-center justify-between">
                          <p className="text-xs text-slate-600 font-medium">{formatDate(task.createdDate)}</p>
                          <div className="flex items-center gap-2">
                            {task.assignedByName && (
                              <span className="text-xs text-violet-400 font-semibold">
                                ↑ by {task.assignedByName}
                              </span>
                            )}
                            {task.checklist.length > 0 && (
                              <p className="text-xs text-slate-500 font-semibold">
                                {task.checklist.filter(c => c.done).length}/{task.checklist.length} done
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add Task Dialog */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-md">
          <DialogHeader>
            <DialogTitle className="text-white font-bold">Add New Task</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            <div className="space-y-1.5">
              <Label className="text-slate-300 text-sm font-semibold">Title</Label>
              <Input placeholder="Task title" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 font-medium" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-slate-300 text-sm font-semibold">Description</Label>
              <Textarea placeholder="What needs to be done?" value={newDesc} onChange={(e) => setNewDesc(e.target.value)} rows={3} className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 resize-none font-medium" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-slate-300 text-sm font-semibold">Status</Label>
              <Select value={newStatus} onValueChange={(v) => setNewStatus(v as Status)}>
                <SelectTrigger className="bg-slate-800 border-slate-700 text-white font-medium">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="In Progress">In Progress</SelectItem>
                  <SelectItem value="Done">Done</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-slate-300 text-sm font-semibold">Checklist</Label>
              <div className="flex gap-2">
                <Input placeholder="Add checklist item" value={newCheckInput} onChange={(e) => setNewCheckInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addCheckItem()} className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 font-medium" />
                <Button type="button" size="sm" onClick={addCheckItem} className="bg-slate-700 hover:bg-slate-600 text-white shrink-0 font-semibold">Add</Button>
              </div>
              {newCheckItems.length > 0 && (
                <div className="space-y-1.5 mt-2">
                  {newCheckItems.map((item) => (
                    <div key={item.id} className="flex items-center justify-between bg-slate-800 rounded-md px-3 py-2">
                      <span className="text-sm text-slate-300 font-medium">{item.text}</span>
                      <button onClick={() => setNewCheckItems((p) => p.filter((c) => c.id !== item.id))} className="text-slate-500 hover:text-red-400 ml-2"><X size={14} /></button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="flex gap-2 pt-2">
              <Button onClick={saveTask} className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold">Save Task</Button>
              <Button variant="outline" onClick={() => setAddOpen(false)} className="border-slate-700 text-slate-300 hover:bg-slate-800 font-semibold">Cancel</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Task Detail Dialog */}
      {detailTask && (
        <Dialog open={!!detailTask} onOpenChange={(open) => !open && setDetailTask(null)}>
          <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-md">
            <DialogHeader>
              <DialogTitle className="text-white font-bold pr-4">{detailTask.title}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-2">
              <div className="flex items-center gap-2">
                <Badge className={cn("text-xs border font-semibold", statusColors[detailTask.status])} variant="outline">{detailTask.status}</Badge>
                <span className="text-xs text-slate-500 font-medium">{formatDate(detailTask.createdDate)}</span>
                {detailTask.ownerId !== "1" && (
                  <div className="flex items-center gap-1.5 ml-auto">
                    <div className={cn("h-5 w-5 rounded-full flex items-center justify-center text-xs font-bold text-white", getUserInitialColor(TEAM_MEMBERS.find(m => m.id === detailTask.ownerId)?.initial ?? ""))}>
                      {TEAM_MEMBERS.find(m => m.id === detailTask.ownerId)?.initial}
                    </div>
                    <span className="text-xs text-slate-500 font-medium">{TEAM_MEMBERS.find(m => m.id === detailTask.ownerId)?.name}</span>
                  </div>
                )}
              </div>
              {detailTask.description && <p className="text-sm text-slate-400 leading-relaxed">{detailTask.description}</p>}
              {detailTask.checklist.length > 0 && (
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">
                    Checklist ({detailTask.checklist.filter((c) => c.done).length}/{detailTask.checklist.length})
                  </p>
                  <div className="space-y-2">
                    {detailTask.checklist.map((item) => (
                      <div key={item.id} className="flex items-center gap-2.5">
                        <Checkbox
                          id={item.id}
                          checked={item.done}
                          onCheckedChange={() => detailTask.ownerId === "1" && toggleDetailCheck(item.id)}
                          disabled={detailTask.ownerId !== "1"}
                          className="border-slate-600 data-[state=checked]:bg-indigo-600 data-[state=checked]:border-indigo-600"
                        />
                        <label htmlFor={item.id} className={cn("text-sm font-medium", item.done ? "line-through text-slate-600" : "text-slate-300")}>
                          {item.text}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {detailTask.ownerId === "1" && (
                <Button onClick={toggleDetailStatus} className={cn("w-full font-semibold", detailTask.status === "Done" ? "bg-slate-700 hover:bg-slate-600 text-white" : "bg-emerald-600 hover:bg-emerald-700 text-white")}>
                  {detailTask.status === "Done" ? "Mark as In Progress" : "Mark as Done"}
                </Button>
              )}
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Assign Task Dialog */}
      <Dialog open={assignOpen} onOpenChange={setAssignOpen}>
        <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-md">
          <DialogHeader>
            <DialogTitle className="text-white font-bold flex items-center gap-2">
              <span className="text-violet-400">↑</span> Assign Task
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            <div className="space-y-1.5">
              <Label className="text-slate-300 text-sm font-semibold">Assign To</Label>
              <Select value={assignTo} onValueChange={setAssignTo}>
                <SelectTrigger className="bg-slate-800 border-slate-700 text-white font-medium">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  {TEAM_MEMBERS.map((m) => (
                    <SelectItem key={m.id} value={m.id}>
                      <div className="flex items-center gap-2">
                        <div className={cn("h-4 w-4 rounded-full flex items-center justify-center text-xs font-bold text-white", m.color)}>
                          {m.initial}
                        </div>
                        {m.name} — {m.role}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-slate-300 text-sm font-semibold">Task Title</Label>
              <Input
                placeholder="What needs to be done?"
                value={assignTitle}
                onChange={(e) => setAssignTitle(e.target.value)}
                className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 font-medium"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-slate-300 text-sm font-semibold">Description</Label>
              <Textarea
                placeholder="Add context or details…"
                value={assignDesc}
                onChange={(e) => setAssignDesc(e.target.value)}
                rows={3}
                className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 resize-none font-medium"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-slate-300 text-sm font-semibold">Checklist <span className="text-slate-600 font-normal">(optional)</span></Label>
              <div className="flex gap-2">
                <Input
                  placeholder="Add checklist item"
                  value={assignCheckInput}
                  onChange={(e) => setAssignCheckInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addAssignCheckItem()}
                  className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 font-medium"
                />
                <Button type="button" size="sm" onClick={addAssignCheckItem} className="bg-slate-700 hover:bg-slate-600 text-white shrink-0 font-semibold">Add</Button>
              </div>
              {assignCheckItems.length > 0 && (
                <div className="space-y-1.5 mt-2">
                  {assignCheckItems.map((item) => (
                    <div key={item.id} className="flex items-center justify-between bg-slate-800 rounded-md px-3 py-2">
                      <span className="text-sm text-slate-300 font-medium">{item.text}</span>
                      <button onClick={() => setAssignCheckItems((p) => p.filter((c) => c.id !== item.id))} className="text-slate-500 hover:text-red-400 ml-2"><X size={14} /></button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500 bg-slate-800/50 rounded-lg px-3 py-2">
              <span className="text-violet-400 font-semibold">Assigned by:</span>
              <span className="font-semibold text-white">Luvkush</span>
              <span className="text-slate-600">· This will appear on their task card</span>
            </div>
            <div className="flex gap-2 pt-1">
              <Button onClick={saveAssignedTask} className="flex-1 bg-violet-600 hover:bg-violet-700 text-white font-semibold">Assign Task</Button>
              <Button variant="outline" onClick={() => setAssignOpen(false)} className="border-slate-700 text-slate-300 hover:bg-slate-800 font-semibold">Cancel</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
