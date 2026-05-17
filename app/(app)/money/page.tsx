"use client";

import { useState } from "react";
import { Plus, IndianRupee, TrendingDown, TrendingUp, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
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
import { cn } from "@/lib/utils";
import { format, parseISO } from "date-fns";

type EntryType = "Spend" | "Earn";

interface MoneyEntry {
  id: string;
  type: EntryType;
  description: string;
  amount: number;
  person: string;
  date: string; // YYYY-MM-DD
}

const SEED: MoneyEntry[] = [
  {
    id: "e1",
    type: "Earn",
    description: "Consulting Project (Raj Mehta)",
    amount: 25000,
    person: "Luvkush",
    date: "2026-05-17",
  },
  {
    id: "e2",
    type: "Spend",
    description: "AWS Server Costs",
    amount: 4500,
    person: "Manas",
    date: "2026-05-14",
  },
  {
    id: "e3",
    type: "Earn",
    description: "Beta Customer Deposit",
    amount: 10000,
    person: "Manas",
    date: "2026-05-15",
  },
  {
    id: "e4",
    type: "Spend",
    description: "Domain Registration (propertyhub.in)",
    amount: 2200,
    person: "Luvkush",
    date: "2026-05-13",
  },
  {
    id: "e5",
    type: "Earn",
    description: "Freelance Design Work",
    amount: 8500,
    person: "Aditya",
    date: "2026-05-11",
  },
  {
    id: "e6",
    type: "Spend",
    description: "Design Tools (Figma Pro)",
    amount: 1800,
    person: "Aditya",
    date: "2026-05-12",
  },
  {
    id: "e7",
    type: "Earn",
    description: "Grant Money (Startup India)",
    amount: 50000,
    person: "Manas",
    date: "2026-05-09",
  },
  {
    id: "e8",
    type: "Spend",
    description: "Office Supplies",
    amount: 3750,
    person: "Luvkush",
    date: "2026-05-10",
  },
];

function fmtINR(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

function formatDate(d: string) {
  return format(parseISO(d), "dd MMM yyyy");
}

export default function MoneyPage() {
  const [entries, setEntries] = useState<MoneyEntry[]>(SEED);
  const [open, setOpen] = useState(false);

  // Form
  const [newType, setNewType] = useState<EntryType>("Spend");
  const [newDesc, setNewDesc] = useState("");
  const [newAmount, setNewAmount] = useState("");
  const [newPerson, setNewPerson] = useState("Luvkush");
  const [newDate, setNewDate] = useState("");

  // Filters
  const [filterType, setFilterType] = useState<"All" | EntryType>("All");
  const [filterPerson, setFilterPerson] = useState("All");
  const [filterFrom, setFilterFrom] = useState("");
  const [filterTo, setFilterTo] = useState("");

  const totalSpend = entries
    .filter((e) => e.type === "Spend")
    .reduce((s, e) => s + e.amount, 0);
  const totalEarn = entries
    .filter((e) => e.type === "Earn")
    .reduce((s, e) => s + e.amount, 0);
  const net = totalEarn - totalSpend;

  const filtered = entries
    .filter((e) => {
      const typeOk = filterType === "All" || e.type === filterType;
      const personOk = filterPerson === "All" || e.person === filterPerson;
      const fromOk = filterFrom ? e.date >= filterFrom : true;
      const toOk = filterTo ? e.date <= filterTo : true;
      return typeOk && personOk && fromOk && toOk;
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  function addEntry() {
    if (!newDesc.trim() || !newAmount || isNaN(Number(newAmount))) return;
    const e: MoneyEntry = {
      id: `e-${Date.now()}`,
      type: newType,
      description: newDesc.trim(),
      amount: Number(newAmount),
      person: newPerson,
      date: newDate || format(new Date(), "yyyy-MM-dd"),
    };
    setEntries((prev) => [e, ...prev]);
    setNewType("Spend");
    setNewDesc("");
    setNewAmount("");
    setNewPerson("Luvkush");
    setNewDate("");
    setOpen(false);
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-semibold text-white">Money</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Team spend &amp; earnings tracker · INR
          </p>
        </div>
        <Button
          size="sm"
          className="bg-indigo-600 hover:bg-indigo-700 text-white gap-2"
          onClick={() => setOpen(true)}
        >
          <Plus size={14} />
          Add Entry
        </Button>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-slate-900 border border-red-500/20 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown size={16} className="text-red-400" />
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
              Total Spend
            </span>
          </div>
          <p className="text-2xl font-bold text-red-400">{fmtINR(totalSpend)}</p>
        </div>
        <div className="bg-slate-900 border border-emerald-500/20 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp size={16} className="text-emerald-400" />
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
              Total Earn
            </span>
          </div>
          <p className="text-2xl font-bold text-emerald-400">
            {fmtINR(totalEarn)}
          </p>
        </div>
        <div
          className={cn(
            "bg-slate-900 rounded-xl p-5 border",
            net >= 0 ? "border-indigo-500/20" : "border-red-500/20"
          )}
        >
          <div className="flex items-center gap-2 mb-2">
            {net >= 0 ? (
              <IndianRupee size={16} className="text-indigo-400" />
            ) : (
              <Minus size={16} className="text-red-400" />
            )}
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
              Net Balance
            </span>
          </div>
          <p
            className={cn(
              "text-2xl font-bold",
              net >= 0 ? "text-indigo-400" : "text-red-400"
            )}
          >
            {fmtINR(net)}
          </p>
        </div>
      </div>

      {/* Filter bar */}
      <div className="flex flex-wrap gap-3 mb-4 p-4 bg-slate-900 border border-slate-800 rounded-xl">
        <div className="flex items-center gap-2">
          <Label className="text-slate-500 text-xs whitespace-nowrap">
            From
          </Label>
          <Input
            type="date"
            value={filterFrom}
            onChange={(e) => setFilterFrom(e.target.value)}
            className="bg-slate-800 border-slate-700 text-white h-8 text-sm w-36 [color-scheme:dark]"
          />
        </div>
        <div className="flex items-center gap-2">
          <Label className="text-slate-500 text-xs">To</Label>
          <Input
            type="date"
            value={filterTo}
            onChange={(e) => setFilterTo(e.target.value)}
            className="bg-slate-800 border-slate-700 text-white h-8 text-sm w-36 [color-scheme:dark]"
          />
        </div>
        <Select
          value={filterType}
          onValueChange={(v) => setFilterType(v as "All" | EntryType)}
        >
          <SelectTrigger className="bg-slate-800 border-slate-700 text-white h-8 text-sm w-28">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-slate-800 border-slate-700">
            <SelectItem value="All">All types</SelectItem>
            <SelectItem value="Spend">Spend</SelectItem>
            <SelectItem value="Earn">Earn</SelectItem>
          </SelectContent>
        </Select>
        <Select
          value={filterPerson}
          onValueChange={setFilterPerson}
        >
          <SelectTrigger className="bg-slate-800 border-slate-700 text-white h-8 text-sm w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-slate-800 border-slate-700">
            <SelectItem value="All">All people</SelectItem>
            <SelectItem value="Luvkush">Luvkush</SelectItem>
            <SelectItem value="Manas">Manas</SelectItem>
            <SelectItem value="Aditya">Aditya</SelectItem>
          </SelectContent>
        </Select>
        {(filterType !== "All" || filterPerson !== "All" || filterFrom || filterTo) && (
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              setFilterType("All");
              setFilterPerson("All");
              setFilterFrom("");
              setFilterTo("");
            }}
            className="text-slate-500 hover:text-white h-8 text-xs"
          >
            Clear filters
          </Button>
        )}
      </div>

      {/* Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-800">
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Date
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Type
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Description
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Amount
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Person
              </th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-12 text-center text-slate-600 text-sm"
                >
                  No entries match your filters.
                </td>
              </tr>
            ) : (
              filtered.map((e, i) => (
                <tr
                  key={e.id}
                  className={cn(
                    "border-b border-slate-800/60",
                    i % 2 === 1 && "bg-slate-800/10"
                  )}
                >
                  <td className="px-4 py-3 text-slate-400 whitespace-nowrap">
                    {formatDate(e.date)}
                  </td>
                  <td className="px-4 py-3">
                    <Badge
                      className={cn(
                        "text-xs border-0",
                        e.type === "Spend"
                          ? "bg-red-500/20 text-red-400"
                          : "bg-emerald-500/20 text-emerald-400"
                      )}
                    >
                      {e.type}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-slate-300">{e.description}</td>
                  <td
                    className={cn(
                      "px-4 py-3 text-right font-medium tabular-nums",
                      e.type === "Spend" ? "text-red-400" : "text-emerald-400"
                    )}
                  >
                    {e.type === "Spend" ? "−" : "+"}
                    {fmtINR(e.amount)}
                  </td>
                  <td className="px-4 py-3 text-slate-400">{e.person}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Add Entry Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-slate-900 border-slate-800 text-white max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-white">Add Entry</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            <div className="space-y-1.5">
              <Label className="text-slate-300 text-sm">Type</Label>
              <Select
                value={newType}
                onValueChange={(v) => setNewType(v as EntryType)}
              >
                <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  <SelectItem value="Spend">Spend</SelectItem>
                  <SelectItem value="Earn">Earn</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-slate-300 text-sm">Description</Label>
              <Input
                placeholder="What was this for?"
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-slate-300 text-sm">Amount (₹)</Label>
              <Input
                type="number"
                placeholder="0"
                value={newAmount}
                onChange={(e) => setNewAmount(e.target.value)}
                className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-slate-300 text-sm">Person</Label>
              <Select value={newPerson} onValueChange={setNewPerson}>
                <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  <SelectItem value="Luvkush">Luvkush</SelectItem>
                  <SelectItem value="Manas">Manas</SelectItem>
                  <SelectItem value="Aditya">Aditya</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-slate-300 text-sm">Date</Label>
              <Input
                type="date"
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
                className="bg-slate-800 border-slate-700 text-white [color-scheme:dark]"
              />
            </div>
            <div className="flex gap-2 pt-1">
              <Button
                onClick={addEntry}
                className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white"
              >
                Add Entry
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
