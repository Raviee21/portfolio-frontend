import { useState, type ChangeEvent, type FormEvent } from "react";
import { Plus, Trash2, Upload } from "lucide-react";
import { resolveAssetUrl, uploadFile } from "@/lib/apiClient";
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

export interface AdminSkill {
  id: string;
  name: string;
  logoUrl: string;
}

interface SkillsTabProps {
  skills: AdminSkill[];
  onAdd: (skill: AdminSkill) => void;
  onDelete: (id: string) => void;
}

export function SkillsTab({ skills, onAdd, onDelete }: SkillsTabProps) {
  const [name, setName] = useState("");
  const [logoUrl, setLogoUrl] = useState("");

  const handleLogoUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLogoUrl(await uploadFile(file));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !logoUrl.trim()) return;
    onAdd({
      id: crypto.randomUUID(),
      name: name.trim(),
      logoUrl: logoUrl.trim(),
    });
    setName("");
    setLogoUrl("");
  };

  return (
    <Card className="rounded-none border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
      <CardHeader>
        <CardTitle className="font-sans text-base">
          Manage Core Stack Logos
        </CardTitle>
        <CardDescription className="text-xs">
          Upload an SVG/PNG skill logo or paste a logo URL.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-end"
        >
          <div className="space-y-1 sm:col-span-3">
            <Label htmlFor="skill-name" className="text-xs">
              Skill Name
            </Label>
            <Input
              id="skill-name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Docker"
              className="rounded-none text-xs"
            />
          </div>

          <div className="space-y-1 sm:col-span-5">
            <Label htmlFor="skill-logo-url" className="text-xs">
              Logo URL (optional if uploading)
            </Label>
            <Input
              id="skill-logo-url"
              value={logoUrl}
              onChange={(e) => setLogoUrl(e.target.value)}
              placeholder="https://cdn.jsdelivr.net/.../docker.svg"
              className="rounded-none text-xs"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="skill-logo-file"
              className="flex h-9 cursor-pointer items-center justify-center gap-1.5 border border-dashed border-neutral-300 bg-neutral-50 px-3 text-xs text-neutral-600 hover:border-neutral-500 dark:border-neutral-700 dark:bg-neutral-950"
            >
              <Upload className="h-3.5 w-3.5" /> Upload
            </label>
            <input
              id="skill-logo-file"
              type="file"
              accept="image/*"
              onChange={handleLogoUpload}
              className="hidden"
            />
          </div>

          <div className="sm:col-span-2">
            <Button
              type="submit"
              className="w-full rounded-none bg-neutral-900 text-xs text-white hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900"
            >
              <Plus className="mr-1 h-3.5 w-3.5" /> Add
            </Button>
          </div>
        </form>

        <div className="grid grid-cols-3 gap-3 sm:grid-cols-6 md:grid-cols-10">
          {skills.map((skill) => (
            <div
              key={skill.id}
              title={skill.name}
              className="group relative flex aspect-square items-center justify-center border border-neutral-200 bg-neutral-50 p-3 dark:border-neutral-800 dark:bg-neutral-950"
            >
              <img
                src={resolveAssetUrl(skill.logoUrl)}
                alt={skill.name}
                className="h-8 w-8 object-contain"
              />
              <button
                type="button"
                onClick={() => onDelete(skill.id)}
                aria-label={`Remove ${skill.name}`}
                className="absolute right-1 top-1 hidden bg-white p-0.5 text-neutral-500 hover:text-red-600 group-hover:block dark:bg-neutral-900"
              >
                <Trash2 className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
