import { useState, type FormEvent } from "react";
import { Pencil, Plus, Save, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export interface AdminCert {
  id: string;
  name: string;
  issuer: string;
  date: string;
  credentialUrl: string;
}

interface CertificationsTabProps {
  certs: AdminCert[];
  onAdd: (cert: AdminCert) => void;
  onUpdate: (cert: AdminCert) => void;
  onDelete: (id: string) => void;
}

const EMPTY_FORM = { name: "", issuer: "", date: "", credentialUrl: "" };

export function CertificationsTab({
  certs,
  onAdd,
  onUpdate,
  onDelete,
}: CertificationsTabProps) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleEdit = (cert: AdminCert) => {
    setEditingId(cert.id);
    setForm({
      name: cert.name,
      issuer: cert.issuer,
      date: cert.date,
      credentialUrl: cert.credentialUrl,
    });
  };

  const handleCancel = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;

    if (editingId) {
      onUpdate({ id: editingId, ...form });
      setEditingId(null);
    } else {
      onAdd({ id: crypto.randomUUID(), ...form });
    }
    setForm(EMPTY_FORM);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <Card className="rounded-none border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900 lg:col-span-5">
        <CardHeader>
          <CardTitle className="font-sans text-base">
            {editingId ? "Edit Certification" : "Add Certification"}
          </CardTitle>
          <CardDescription className="text-xs">
            Include a credential verification URL.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="space-y-1">
              <Label htmlFor="cert-name" className="text-xs">
                Name
              </Label>
              <Input
                id="cert-name"
                required
                value={form.name}
                onChange={(e) =>
                  setForm((c) => ({ ...c, name: e.target.value }))
                }
                placeholder="AWS Cloud Practitioner"
                className="rounded-none text-xs"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <Label htmlFor="cert-issuer" className="text-xs">
                  Issuer
                </Label>
                <Input
                  id="cert-issuer"
                  value={form.issuer}
                  onChange={(e) =>
                    setForm((c) => ({ ...c, issuer: e.target.value }))
                  }
                  placeholder="Amazon"
                  className="rounded-none text-xs"
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="cert-date" className="text-xs">
                  Date
                </Label>
                <Input
                  id="cert-date"
                  value={form.date}
                  onChange={(e) =>
                    setForm((c) => ({ ...c, date: e.target.value }))
                  }
                  placeholder="Dec 2026"
                  className="rounded-none text-xs"
                />
              </div>
            </div>
            <div className="space-y-1">
              <Label htmlFor="cert-url" className="text-xs">
                Credential URL
              </Label>
              <Input
                id="cert-url"
                value={form.credentialUrl}
                onChange={(e) =>
                  setForm((c) => ({ ...c, credentialUrl: e.target.value }))
                }
                placeholder="https://..."
                className="rounded-none text-xs"
              />
            </div>

            <div className="flex gap-2">
              <Button
                type="submit"
                className="flex-1 rounded-none bg-neutral-900 text-xs text-white hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900"
              >
                {editingId ? (
                  <>
                    <Save className="mr-1.5 h-3.5 w-3.5" /> Update
                  </>
                ) : (
                  <>
                    <Plus className="mr-1.5 h-3.5 w-3.5" /> Add Certification
                  </>
                )}
              </Button>
              {editingId && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleCancel}
                  className="rounded-none border-neutral-200 px-3 text-xs dark:border-neutral-700"
                >
                  <X className="h-3.5 w-3.5" />
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      <Card className="rounded-none border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900 lg:col-span-7">
        <CardHeader>
          <CardTitle className="font-sans text-base">
            Current Certifications
          </CardTitle>
          <CardDescription className="text-xs">
            {certs.length} total items
          </CardDescription>
        </CardHeader>
        <CardContent className="divide-y divide-neutral-200 dark:divide-neutral-800">
          {certs.map((c) => (
            <div
              key={c.id}
              className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0"
            >
              <div>
                <p className="font-sans text-sm font-semibold">{c.name}</p>
                <p className="text-[11px] text-neutral-500">
                  {c.issuer} · {c.date}
                </p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => handleEdit(c)}
                  aria-label={`Edit ${c.name}`}
                  className="p-1.5 text-neutral-400 transition-colors hover:text-neutral-900 dark:hover:text-neutral-100"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(c.id)}
                  aria-label={`Delete ${c.name}`}
                  className="p-1.5 text-neutral-400 transition-colors hover:text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
