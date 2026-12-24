import { useEffect, useState, type FormEvent } from "react";
import { Check, Pencil, Plus, Save, Trash2, X } from "lucide-react";
import { apiClient } from "@/lib/apiClient";
import type { Experience } from "@/types/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type ExperienceForm = Omit<Experience, "id">;
const emptyEntry: ExperienceForm = { type: "EXPERIENCE", title: "", organization: "", dates: "" };

export function AboutTab() {
  const [summary, setSummary] = useState("");
  const [entries, setEntries] = useState<Experience[]>([]);
  const [entry, setEntry] = useState<ExperienceForm>(emptyEntry);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([apiClient.get<{ summary: string }>("/api/admin/summary"), apiClient.get<Experience[]>("/api/admin/experiences")])
      .then(([summaryResponse, entriesResponse]) => {
        setSummary(summaryResponse.data.summary ?? "");
        setEntries(entriesResponse.data);
      })
      .catch(() => setError("Could not load the current about content."));
  }, []);

  const showSaved = () => {
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2000);
  };

  const saveSummary = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    try {
      await apiClient.put("/api/admin/summary", { summary });
      showSaved();
    } catch {
      setError("Could not save the summary. It cannot be blank.");
    }
  };

  const submitEntry = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    try {
      if (editingId === null) {
        const { data } = await apiClient.post<Experience>("/api/admin/experiences", entry);
        setEntries((current) => [...current, data]);
      } else {
        const { data } = await apiClient.put<Experience>(`/api/admin/experiences/${editingId}`, entry);
        setEntries((current) => current.map((item) => item.id === editingId ? data : item));
      }
      setEntry(emptyEntry);
      setEditingId(null);
    } catch {
      setError("Could not save this entry. A title is required.");
    }
  };

  const editEntry = (item: Experience) => {
    setEditingId(item.id);
    setEntry({ type: item.type, title: item.title, organization: item.organization ?? "", dates: item.dates ?? "" });
  };

  const deleteEntry = async (id: number) => {
    setError("");
    try {
      await apiClient.delete(`/api/admin/experiences/${id}`);
      setEntries((current) => current.filter((item) => item.id !== id));
    } catch {
      setError("Could not delete this entry.");
    }
  };

  return <div className="space-y-6">
    {error && <p role="alert" className="text-xs text-red-600">{error}</p>}
    <Card className="rounded-none border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
      <CardHeader><CardTitle className="font-sans text-base">Edit Summary</CardTitle><CardDescription className="text-xs">This text appears in the public About section.</CardDescription></CardHeader>
      <CardContent><form onSubmit={saveSummary} className="max-w-2xl space-y-4"><textarea id="about-summary" required rows={4} value={summary} onChange={(event) => setSummary(event.target.value)} className="w-full rounded-none border border-neutral-200 bg-neutral-50 p-3 text-xs leading-relaxed dark:border-neutral-800 dark:bg-neutral-950" /><Button type="submit" className="rounded-none bg-neutral-900 px-5 text-xs text-white dark:bg-neutral-100 dark:text-neutral-900">{saved ? <><Check className="mr-1.5 h-3.5 w-3.5" /> Saved</> : <><Save className="mr-1.5 h-3.5 w-3.5" /> Save Changes</>}</Button></form></CardContent>
    </Card>
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <Card className="rounded-none border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900 lg:col-span-5"><CardHeader><CardTitle className="font-sans text-base">{editingId === null ? "Add Education / Experience" : "Edit Entry"}</CardTitle></CardHeader><CardContent><form onSubmit={submitEntry} className="space-y-3"><div className="space-y-1"><Label htmlFor="entry-type" className="text-xs">Type</Label><select id="entry-type" value={entry.type} onChange={(event) => setEntry((current) => ({ ...current, type: event.target.value as Experience["type"] }))} className="h-9 w-full border border-neutral-200 bg-neutral-50 px-3 text-xs dark:border-neutral-800 dark:bg-neutral-950"><option value="EXPERIENCE">Experience</option><option value="EDUCATION">Education</option></select></div><div className="space-y-1"><Label htmlFor="entry-title" className="text-xs">Title / Degree</Label><Input id="entry-title" required value={entry.title} onChange={(event) => setEntry((current) => ({ ...current, title: event.target.value }))} className="rounded-none text-xs" /></div><div className="space-y-1"><Label htmlFor="entry-org" className="text-xs">Company / University</Label><Input id="entry-org" value={entry.organization} onChange={(event) => setEntry((current) => ({ ...current, organization: event.target.value }))} className="rounded-none text-xs" /></div><div className="space-y-1"><Label htmlFor="entry-dates" className="text-xs">Dates</Label><Input id="entry-dates" value={entry.dates} onChange={(event) => setEntry((current) => ({ ...current, dates: event.target.value }))} className="rounded-none text-xs" /></div><div className="flex gap-2"><Button type="submit" className="flex-1 rounded-none bg-neutral-900 text-xs text-white dark:bg-neutral-100 dark:text-neutral-900">{editingId === null ? <><Plus className="mr-1.5 h-3.5 w-3.5" /> Add Entry</> : <><Save className="mr-1.5 h-3.5 w-3.5" /> Update Entry</>}</Button>{editingId !== null && <Button type="button" variant="outline" onClick={() => { setEntry(emptyEntry); setEditingId(null); }} className="rounded-none"><X className="h-3.5 w-3.5" /></Button>}</div></form></CardContent></Card>
      <Card className="rounded-none border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900 lg:col-span-7"><CardHeader><CardTitle className="font-sans text-base">Education &amp; Experience</CardTitle><CardDescription className="text-xs">{entries.length} total entries</CardDescription></CardHeader><CardContent className="divide-y divide-neutral-200 dark:divide-neutral-800">{entries.map((item) => <div key={item.id} className="flex items-start justify-between gap-4 py-3"><div><span className="text-[10px] uppercase tracking-wider text-neutral-500">{item.type}</span><p className="font-sans text-sm font-semibold">{item.title}</p><p className="text-[11px] text-neutral-500">{[item.organization, item.dates].filter(Boolean).join(" · ")}</p></div><div className="flex gap-1"><button type="button" onClick={() => editEntry(item)} aria-label={`Edit ${item.title}`} className="p-1.5 text-neutral-400 hover:text-neutral-900"><Pencil className="h-3.5 w-3.5" /></button><button type="button" onClick={() => deleteEntry(item.id)} aria-label={`Delete ${item.title}`} className="p-1.5 text-neutral-400 hover:text-red-600"><Trash2 className="h-3.5 w-3.5" /></button></div></div>)}</CardContent></Card>
    </div>
  </div>;
}
