"use client";

import {
  useState,
  useRef,
  useCallback,
  useEffect,
} from "react";
import { Plus, Search, ChevronUp, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

// ─── Column definitions ────────────────────────────────────────────────────
type ColType = "text" | "number" | "date" | "dropdown";

interface ColDef {
  id: string;
  header: string;
  width: number;
  type: ColType;
  options?: string[];
}

const COLUMNS: ColDef[] = [
  { id: "name",         header: "Lead Name",      width: 180, type: "text" },
  { id: "phone",        header: "Phone",           width: 130, type: "text" },
  { id: "email",        header: "Email",           width: 190, type: "text" },
  { id: "company",      header: "Company",         width: 170, type: "text" },
  { id: "city",         header: "City",            width: 120, type: "text" },
  { id: "state",        header: "State",           width: 120, type: "text" },
  {
    id: "propType", header: "Property Type", width: 155, type: "dropdown",
    options: ["Residential", "Commercial", "Industrial", "Land", "Mixed-Use"],
  },
  { id: "budget",       header: "Budget (₹)",      width: 130, type: "text" },
  { id: "area",         header: "Area (sq ft)",    width: 120, type: "number" },
  {
    id: "stage", header: "Stage", width: 140, type: "dropdown",
    options: ["New", "Contacted", "Interested", "Demo Done", "Negotiation", "Signed", "Lost"],
  },
  {
    id: "source", header: "Source", width: 130, type: "dropdown",
    options: ["LinkedIn", "Referral", "Walk-in", "Cold Call", "Website", "Other"],
  },
  {
    id: "owner", header: "Owner", width: 120, type: "dropdown",
    options: ["Luvkush", "Manas", "Aditya"],
  },
  {
    id: "priority", header: "Priority", width: 110, type: "dropdown",
    options: ["High", "Medium", "Low"],
  },
  { id: "nextFollowup", header: "Next Follow-up",  width: 145, type: "date" },
  { id: "lastContact",  header: "Last Contact",    width: 135, type: "date" },
  { id: "requirements", header: "Requirements",    width: 210, type: "text" },
  { id: "areaPref",     header: "Area Preference", width: 165, type: "text" },
  { id: "timeline",     header: "Timeline",        width: 120, type: "text" },
  { id: "referredBy",   header: "Referred By",     width: 145, type: "text" },
  { id: "notes",        header: "Notes",           width: 220, type: "text" },
];

// ─── Badge colour helpers ─────────────────────────────────────────────────
const STAGE_STYLE: Record<string, string> = {
  "New":         "bg-blue-500/20 text-blue-400",
  "Contacted":   "bg-yellow-500/20 text-yellow-400",
  "Interested":  "bg-orange-500/20 text-orange-400",
  "Demo Done":   "bg-violet-500/20 text-violet-400",
  "Negotiation": "bg-amber-500/20 text-amber-400",
  "Signed":      "bg-emerald-500/20 text-emerald-400",
  "Lost":        "bg-red-500/20 text-red-400",
};
const PRIORITY_STYLE: Record<string, string> = {
  "High":   "bg-red-500/20 text-red-400",
  "Medium": "bg-amber-500/20 text-amber-400",
  "Low":    "bg-slate-500/20 text-slate-400",
};
const OWNER_STYLE: Record<string, string> = {
  "Luvkush": "bg-indigo-500/20 text-indigo-400",
  "Manas":   "bg-violet-500/20 text-violet-400",
  "Aditya":  "bg-emerald-500/20 text-emerald-400",
};

function badgeFor(col: ColDef, val: string) {
  if (!val) return null;
  let cls = "";
  if (col.id === "stage")    cls = STAGE_STYLE[val] ?? "";
  if (col.id === "priority") cls = PRIORITY_STYLE[val] ?? "";
  if (col.id === "owner")    cls = OWNER_STYLE[val] ?? "";
  if (!cls) return null;
  return <span className={cn("px-2 py-0.5 rounded-full text-xs font-semibold", cls)}>{val}</span>;
}

function fmtDate(v: string) {
  if (!v) return "";
  try {
    const [y, m, d] = v.split("-");
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    return `${d} ${months[parseInt(m)-1]} ${y}`;
  } catch { return v; }
}

// ─── Row/Sheet types ──────────────────────────────────────────────────────
interface Row { id: string; cells: Record<string, string> }
interface Sheet { id: string; name: string; rows: Row[] }

const SEED_ROWS: Record<string, string>[] = [
  { name:"Raj Mehta", phone:"9876543210", email:"raj@mehtaprops.com", company:"Mehta Properties", city:"Mumbai", state:"Maharashtra", propType:"Commercial", budget:"₹85,00,000", area:"2400", stage:"Demo Done", source:"LinkedIn", owner:"Luvkush", priority:"High", nextFollowup:"2026-05-20", lastContact:"2026-05-16", requirements:"Ground floor office, parking essential", areaPref:"Bandra-Kurla Complex", timeline:"2 months", referredBy:"", notes:"Very interested, finalising budget" },
  { name:"Sunita Properties", phone:"9765432109", email:"info@sunitaprops.in", company:"Sunita Properties Pvt Ltd", city:"Pune", state:"Maharashtra", propType:"Residential", budget:"₹45,00,000", area:"1100", stage:"Contacted", source:"Referral", owner:"Manas", priority:"Medium", nextFollowup:"2026-05-22", lastContact:"2026-05-14", requirements:"2BHK, school nearby", areaPref:"Kothrud or Baner", timeline:"3-4 months", referredBy:"Aditya", notes:"Looking for family home" },
  { name:"Arvind Realty", phone:"9654321098", email:"arvind@arvindrealty.com", company:"Arvind Realty Co.", city:"Delhi", state:"Delhi NCR", propType:"Industrial", budget:"₹1,20,00,000", area:"8000", stage:"New", source:"Cold Call", owner:"Aditya", priority:"Low", nextFollowup:"2026-05-25", lastContact:"2026-05-15", requirements:"Warehouse with loading dock", areaPref:"Faridabad or Gurgaon", timeline:"6 months", referredBy:"", notes:"Early stage, needs nurturing" },
  { name:"Priya Builders", phone:"9543210987", email:"priya@priyabuilders.co", company:"Priya Builders", city:"Bangalore", state:"Karnataka", propType:"Commercial", budget:"₹60,00,000", area:"3500", stage:"Negotiation", source:"Website", owner:"Luvkush", priority:"High", nextFollowup:"2026-05-19", lastContact:"2026-05-17", requirements:"Co-working or flexible office", areaPref:"Koramangala or Indiranagar", timeline:"1 month", referredBy:"", notes:"Price sensitive, needs discount" },
];

function buildRows(count: number): Row[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `r${i + 1}`,
    cells: i < SEED_ROWS.length ? { ...SEED_ROWS[i] } : {},
  }));
}

const ROW_HEIGHT  = 36;
const HEADER_H    = 38;
const ROWNUM_W    = 52;

// ─── Main component ───────────────────────────────────────────────────────
export default function LeadsPage() {
  const [columns, setColumns] = useState<ColDef[]>(COLUMNS);

  const [sheets, setSheets] = useState<Sheet[]>([
    { id: "s1", name: "Sheet 1", rows: buildRows(500) },
  ]);
  const [activeSheet, setActiveSheet] = useState("s1");
  const [editingSheetId, setEditingSheetId] = useState<string | null>(null);
  const [sheetNameInput, setSheetNameInput] = useState("");

  // Column header editing
  const [editingHeader, setEditingHeader] = useState<string | null>(null);
  const [headerInput, setHeaderInput] = useState("");
  const headerInputRef = useRef<HTMLInputElement>(null);

  const sheet = sheets.find((s) => s.id === activeSheet) ?? sheets[0];

  // Editing cell
  const [editCell, setEditCell] = useState<{ ri: number; colId: string } | null>(null);
  const [editVal, setEditVal]   = useState("");
  const inputRef = useRef<HTMLInputElement | HTMLSelectElement>(null);

  // Sort
  const [sortCol, setSortCol]   = useState<string | null>(null);
  const [sortDir, setSortDir]   = useState<"asc" | "desc">("asc");

  // Search
  const [search, setSearch]     = useState("");

  // Virtualization
  const scrollRef       = useRef<HTMLDivElement>(null);
  const [scrollTop, setScrollTop] = useState(0);
  const containerH      = 620; // fixed viewport height for the grid

  function updateSheet(s: Sheet) {
    setSheets((prev) => prev.map((x) => (x.id === s.id ? s : x)));
  }

  // ── Filtering & sorting ─────────────────────────────────────────────────
  let displayRows = sheet.rows;

  if (search.trim()) {
    const q = search.toLowerCase();
    displayRows = displayRows.filter((r) =>
      Object.values(r.cells).some((v) => v.toLowerCase().includes(q))
    );
  }

  if (sortCol) {
    displayRows = [...displayRows].sort((a, b) => {
      const av = a.cells[sortCol] ?? "";
      const bv = b.cells[sortCol] ?? "";
      return sortDir === "asc" ? av.localeCompare(bv, undefined, { numeric: true })
                               : bv.localeCompare(av, undefined, { numeric: true });
    });
  }

  // ── Virtualization ──────────────────────────────────────────────────────
  const BUFFER      = 20;
  const totalRows   = displayRows.length;
  const startIdx    = Math.max(0, Math.floor(scrollTop / ROW_HEIGHT) - BUFFER);
  const endIdx      = Math.min(totalRows - 1, Math.floor((scrollTop + containerH) / ROW_HEIGHT) + BUFFER);
  const visibleRows = displayRows.slice(startIdx, endIdx + 1);
  const paddingTop  = startIdx * ROW_HEIGHT;
  const paddingBot  = Math.max(0, (totalRows - endIdx - 1) * ROW_HEIGHT);

  function handleScroll(e: React.UIEvent<HTMLDivElement>) {
    setScrollTop(e.currentTarget.scrollTop);
  }

  // ── Cell editing ────────────────────────────────────────────────────────
  function startEdit(ri: number, colId: string) {
    // ri is the index in displayRows
    const val = displayRows[ri]?.cells[colId] ?? "";
    setEditCell({ ri, colId });
    setEditVal(val);
  }

  const commitEdit = useCallback(() => {
    if (!editCell) return;
    const { ri, colId } = editCell;
    const targetRow = displayRows[ri];
    if (!targetRow) { setEditCell(null); return; }
    updateSheet({
      ...sheet,
      rows: sheet.rows.map((r) =>
        r.id === targetRow.id ? { ...r, cells: { ...r.cells, [colId]: editVal } } : r
      ),
    });
    setEditCell(null);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editCell, editVal, sheet, displayRows]);

  function handleKeyDown(e: React.KeyboardEvent, ri: number, colId: string) {
    const colIndex = columns.findIndex((c) => c.id === colId);

    if (e.key === "Tab") {
      e.preventDefault();
      commitEdit();
      const nextColIndex = e.shiftKey ? colIndex - 1 : colIndex + 1;
      if (nextColIndex >= 0 && nextColIndex < columns.length) {
        setTimeout(() => startEdit(ri, columns[nextColIndex].id), 0);
      } else if (!e.shiftKey && ri + 1 < totalRows) {
        setTimeout(() => startEdit(ri + 1, COLUMNS[0].id), 0);
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      commitEdit();
      if (ri + 1 < totalRows) setTimeout(() => startEdit(ri + 1, colId), 0);
    } else if (e.key === "Escape") {
      setEditCell(null);
    }
  }

  useEffect(() => {
    if (editCell && inputRef.current) {
      inputRef.current.focus();
    }
  }, [editCell]);

  // ── Column sort ─────────────────────────────────────────────────────────
  function clickSort(colId: string) {
    if (sortCol === colId) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortCol(colId); setSortDir("asc"); }
    setEditCell(null);
  }

  // ── Sheet management ────────────────────────────────────────────────────
  function addSheet() {
    if (sheets.length >= 5) return;
    const id = `s${Date.now()}`;
    const n = sheets.length + 1;
    setSheets((p) => [...p, { id, name: `Sheet ${n}`, rows: buildRows(500) }]);
    setActiveSheet(id);
  }

  function startRenameSheet(s: Sheet) {
    setEditingSheetId(s.id);
    setSheetNameInput(s.name);
  }

  function commitRename() {
    if (!editingSheetId) return;
    setSheets((p) => p.map((s) => s.id === editingSheetId ? { ...s, name: sheetNameInput.trim() || s.name } : s));
    setEditingSheetId(null);
  }

  // ── Column header editing ───────────────────────────────────────────────
  function startEditHeader(colId: string, current: string) {
    setEditingHeader(colId);
    setHeaderInput(current);
    setTimeout(() => headerInputRef.current?.focus(), 0);
  }

  function commitHeaderEdit() {
    if (!editingHeader) return;
    setColumns((prev) =>
      prev.map((c) => c.id === editingHeader ? { ...c, header: headerInput.trim() || c.header } : c)
    );
    setEditingHeader(null);
  }

  // ── Total width ─────────────────────────────────────────────────────────
  const totalWidth = ROWNUM_W + columns.reduce((s, c) => s + c.width, 0);

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] -mt-2">

      {/* ── Top bar ── */}
      <div className="flex items-center justify-between mb-3 shrink-0">
        <h1 className="text-xl font-bold text-white tracking-tight">Leads</h1>
        <div className="relative">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
          <Input
            placeholder="Search all rows…"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setEditCell(null); }}
            className="pl-8 h-8 w-56 bg-slate-900 border-slate-700 text-white placeholder:text-slate-500 text-sm font-medium"
          />
        </div>
      </div>

      {/* ── Sheet tabs ── */}
      <div className="flex items-center gap-0 mb-0 border-b border-slate-800 shrink-0">
        {sheets.map((s) => (
          <div
            key={s.id}
            onDoubleClick={() => startRenameSheet(s)}
            onClick={() => { if (editingSheetId !== s.id) { setActiveSheet(s.id); setEditCell(null); } }}
            className={cn(
              "group flex items-center gap-1.5 px-4 py-2 text-sm font-semibold border-b-2 -mb-px cursor-pointer transition-colors select-none",
              activeSheet === s.id
                ? "border-indigo-500 text-white bg-slate-900"
                : "border-transparent text-slate-500 hover:text-slate-200"
            )}
          >
            {editingSheetId === s.id ? (
              <input
                autoFocus
                value={sheetNameInput}
                onChange={(e) => setSheetNameInput(e.target.value)}
                onBlur={commitRename}
                onKeyDown={(e) => { if (e.key === "Enter") commitRename(); if (e.key === "Escape") setEditingSheetId(null); }}
                onClick={(e) => e.stopPropagation()}
                className="bg-slate-800 text-white text-sm px-1 rounded w-24 outline-none border border-indigo-500 font-semibold"
              />
            ) : s.name}
          </div>
        ))}
        {sheets.length < 5 && (
          <button onClick={addSheet} className="px-3 py-2 text-slate-600 hover:text-white transition-colors" title="New sheet">
            <Plus size={14} />
          </button>
        )}
        <span className="ml-auto pr-3 text-xs text-slate-600 font-medium">
          {totalRows.toLocaleString()} rows · {columns.length} cols · Double-click header to rename column
        </span>
      </div>

      {/* ── Spreadsheet ── */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex-1 overflow-auto border-x border-b border-slate-800 bg-slate-950"
        style={{ height: containerH }}
      >
        <div style={{ width: totalWidth, minWidth: "100%" }}>
          {/* ── Sticky header ── */}
          <div
            className="sticky top-0 z-20 flex border-b border-slate-700 bg-slate-900"
            style={{ height: HEADER_H }}
          >
            {/* Row # header */}
            <div
              className="sticky left-0 z-30 bg-slate-800 border-r border-slate-700 flex items-center justify-center shrink-0"
              style={{ width: ROWNUM_W, height: HEADER_H }}
            >
              <span className="text-xs text-slate-500 font-bold select-none">#</span>
            </div>
            {/* Column headers */}
            {columns.map((col) => (
              <div
                key={col.id}
                onClick={() => editingHeader !== col.id && clickSort(col.id)}
                onDoubleClick={() => startEditHeader(col.id, col.header)}
                className="flex items-center gap-1 px-2 border-r border-slate-700 cursor-pointer hover:bg-slate-800 select-none shrink-0 transition-colors group"
                style={{ width: col.width, height: HEADER_H }}
                title="Click to sort · Double-click to rename"
              >
                {editingHeader === col.id ? (
                  <input
                    ref={headerInputRef}
                    value={headerInput}
                    onChange={(e) => setHeaderInput(e.target.value)}
                    onBlur={commitHeaderEdit}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") commitHeaderEdit();
                      if (e.key === "Escape") setEditingHeader(null);
                      e.stopPropagation();
                    }}
                    onClick={(e) => e.stopPropagation()}
                    className="w-full bg-indigo-950 text-indigo-200 text-xs font-bold px-1 py-0.5 rounded outline-none border border-indigo-500 uppercase tracking-wide"
                  />
                ) : (
                  <>
                    <span className="text-xs font-bold text-slate-300 truncate uppercase tracking-wide flex-1">
                      {col.header}
                    </span>
                    {sortCol === col.id ? (
                      sortDir === "asc"
                        ? <ChevronUp size={11} className="text-indigo-400 shrink-0" />
                        : <ChevronDown size={11} className="text-indigo-400 shrink-0" />
                    ) : (
                      <span className="opacity-0 group-hover:opacity-40 text-slate-400 text-xs shrink-0 transition-opacity">✎</span>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>

          {/* ── Rows ── */}
          <div style={{ paddingTop, paddingBottom: paddingBot }}>
            {visibleRows.map((row, vIdx) => {
              const ri = startIdx + vIdx; // absolute index in displayRows
              const isEven = ri % 2 === 0;
              return (
                <div
                  key={row.id}
                  className={cn(
                    "flex border-b border-slate-800/70 hover:bg-indigo-950/20 transition-colors",
                    isEven ? "bg-slate-950" : "bg-slate-900/30"
                  )}
                  style={{ height: ROW_HEIGHT }}
                >
                  {/* Row number */}
                  <div
                    className="sticky left-0 z-10 flex items-center justify-center shrink-0 border-r border-slate-800 bg-slate-900 text-slate-600 text-xs font-semibold select-none"
                    style={{ width: ROWNUM_W, height: ROW_HEIGHT }}
                  >
                    {ri + 1}
                  </div>

                  {/* Cells */}
                  {columns.map((col) => {
                    const val     = row.cells[col.id] ?? "";
                    const isEdit  = editCell?.ri === ri && editCell?.colId === col.id;
                    const badge   = !isEdit ? badgeFor(col, val) : null;
                    const display = col.type === "date" && !isEdit ? fmtDate(val) : val;

                    return (
                      <div
                        key={col.id}
                        onClick={() => !isEdit && startEdit(ri, col.id)}
                        className={cn(
                          "relative flex items-center border-r border-slate-800/60 cursor-default shrink-0 overflow-hidden",
                          isEdit ? "bg-slate-900 ring-2 ring-inset ring-indigo-500 z-10" : "hover:bg-slate-800/20"
                        )}
                        style={{ width: col.width, height: ROW_HEIGHT }}
                      >
                        {isEdit ? (
                          col.type === "dropdown" && col.options ? (
                            <select
                              ref={inputRef as React.RefObject<HTMLSelectElement>}
                              value={editVal}
                              onChange={(e) => setEditVal(e.target.value)}
                              onBlur={commitEdit}
                              onKeyDown={(e) => handleKeyDown(e as unknown as React.KeyboardEvent, ri, col.id)}
                              className="absolute inset-0 w-full h-full bg-slate-800 text-white text-xs font-medium px-3 border-0 outline-none [color-scheme:dark] cursor-pointer"
                            >
                              <option value="">—</option>
                              {col.options.map((o) => <option key={o} value={o}>{o}</option>)}
                            </select>
                          ) : (
                            <input
                              ref={inputRef as React.RefObject<HTMLInputElement>}
                              type={col.type === "date" ? "date" : col.type === "number" ? "number" : "text"}
                              value={editVal}
                              onChange={(e) => setEditVal(e.target.value)}
                              onBlur={commitEdit}
                              onKeyDown={(e) => handleKeyDown(e, ri, col.id)}
                              className="absolute inset-0 w-full h-full bg-slate-800 text-white text-xs font-medium px-3 border-0 outline-none [color-scheme:dark]"
                            />
                          )
                        ) : (
                          <div className="px-3 w-full overflow-hidden">
                            {badge ?? (
                              <span className={cn(
                                "text-xs truncate block font-medium",
                                display ? "text-slate-200" : "text-slate-700"
                              )}>
                                {display || ""}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Status bar ── */}
      <div className="shrink-0 flex items-center gap-4 px-3 py-1.5 bg-slate-900 border border-t-0 border-slate-800 text-xs text-slate-500 font-medium">
        <span>{totalRows.toLocaleString()} rows</span>
        <span className="text-slate-700">·</span>
        <span>{SEED_ROWS.length} leads entered</span>
        <span className="text-slate-700">·</span>
        <span>Click any cell to edit · Tab to move right · Enter to move down</span>
        {sortCol && (
          <>
            <span className="text-slate-700">·</span>
            <button onClick={() => setSortCol(null)} className="text-indigo-400 hover:text-indigo-300 font-semibold">
              Clear sort
            </button>
          </>
        )}
        {search && (
          <>
            <span className="text-slate-700">·</span>
            <button onClick={() => setSearch("")} className="text-indigo-400 hover:text-indigo-300 font-semibold">
              Clear search
            </button>
          </>
        )}
      </div>
    </div>
  );
}
