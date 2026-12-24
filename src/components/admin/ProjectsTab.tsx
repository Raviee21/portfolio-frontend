import { useState, type ChangeEvent, type FormEvent } from "react";
import { Pencil, Plus, Save, Trash2, Upload, X } from "lucide-react";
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

export interface AdminProject {
  id: string;
  title: string;
  role: string;
  description: string;
  highlights: string[];
  stack: string[];
  showSite: boolean;
  siteUrl?: string;
  showGithub: boolean;
  githubUrl?: string;
  showViewMore: boolean;
  viewMoreUrl?: string;
  imageUrl?: string;
}

const AVAILABLE_SKILLS = [
  "Java",
  "Spring Boot",
  "React",
  "TypeScript",
  "JavaScript",
  "Python",
  "Node.js",
  "Express.js",
  "MySQL",
  "PostgreSQL",
  "PHP",
  "REST APIs",
  "Generative AI",
  "RAG",
  "Git",
  "Linux",
  "HTML/CSS",
];

interface ProjectsTabProps {
  projects: AdminProject[];
  onAdd: (project: AdminProject) => void;
  onUpdate: (project: AdminProject) => void;
  onDelete: (id: string) => void;
}

export function ProjectsTab({
  projects,
  onAdd,
  onUpdate,
  onDelete,
}: ProjectsTabProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [role, setRole] = useState("");
  const [description, setDescription] = useState("");
  const [highlightsText, setHighlightsText] = useState("");
  const [selectedSkill, setSelectedSkill] = useState(AVAILABLE_SKILLS[0]);
  const [stack, setStack] = useState<string[]>([]);
  const [imageUrl, setImageUrl] = useState("");
  const [imageUploadError, setImageUploadError] = useState("");
  const [isUploadingImage, setIsUploadingImage] = useState(false);

  const [showSite, setShowSite] = useState(true);
  const [siteUrl, setSiteUrl] = useState("");

  const [showGithub, setShowGithub] = useState(true);
  const [githubUrl, setGithubUrl] = useState("");

  const [showViewMore, setShowViewMore] = useState(false);
  const [viewMoreUrl, setViewMoreUrl] = useState("");

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setRole("");
    setDescription("");
    setHighlightsText("");
    setStack([]);
    setImageUrl("");
    setImageUploadError("");
    setShowSite(true);
    setSiteUrl("");
    setShowGithub(true);
    setGithubUrl("");
    setShowViewMore(false);
    setViewMoreUrl("");
  };

  const handleAddSkill = () => {
    if (!selectedSkill || stack.includes(selectedSkill)) return;
    setStack((prev) => [...prev, selectedSkill]);
  };

  const handleRemoveSkill = (skill: string) => {
    setStack((prev) => prev.filter((s) => s !== skill));
  };

  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const supportedTypes = ["image/png", "image/jpeg", "image/webp", "image/svg+xml"];
    if (!supportedTypes.includes(file.type) || file.size > 5 * 1024 * 1024) {
      setImageUploadError(
        "Choose a PNG, JPG, WEBP, or SVG image under 5 MB.",
      );
      e.target.value = "";
      return;
    }
    setImageUploadError("");
    setIsUploadingImage(true);
    try {
      setImageUrl(await uploadFile(file));
    } catch {
      setImageUploadError(
        "Image upload failed. Use a PNG, JPG, WEBP, or SVG image under 5 MB.",
      );
    } finally {
      setIsUploadingImage(false);
      // Allow selecting the same file again after a failed attempt.
      e.target.value = "";
    }
  };

  const handleEdit = (p: AdminProject) => {
    setEditingId(p.id);
    setTitle(p.title);
    setRole(p.role);
    setDescription(p.description ?? "");
    setHighlightsText((p.highlights ?? []).join("\n"));
    setStack(p.stack);
    setImageUrl(p.imageUrl ?? "");
    setShowSite(p.showSite);
    setSiteUrl(p.siteUrl ?? "");
    setShowGithub(p.showGithub);
    setGithubUrl(p.githubUrl ?? "");
    setShowViewMore(p.showViewMore);
    setViewMoreUrl(p.viewMoreUrl ?? "");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const payload: AdminProject = {
      id: editingId ?? crypto.randomUUID(),
      title: title.trim(),
      role: role.trim(),
      description: description.trim(),
      highlights: highlightsText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      stack,
      showSite,
      siteUrl: showSite ? siteUrl.trim() : undefined,
      showGithub,
      githubUrl: showGithub ? githubUrl.trim() : undefined,
      showViewMore,
      viewMoreUrl: showViewMore ? viewMoreUrl.trim() : undefined,
      imageUrl: imageUrl || undefined,
    };

    if (editingId) {
      onUpdate(payload);
    } else {
      onAdd(payload);
    }

    resetForm();
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <Card className="rounded-none border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900 lg:col-span-5">
        <CardHeader>
          <CardTitle className="font-sans text-base">
            {editingId ? "Edit Project" : "Add Project"}
          </CardTitle>
          <CardDescription className="text-xs">
            Configure description, highlights, stack tags, links, and preview
            image.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <Label htmlFor="proj-title" className="text-xs">
                Title
              </Label>
              <Input
                id="proj-title"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="ContractLens"
                className="rounded-none text-xs"
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor="proj-role" className="text-xs">
                Role
              </Label>
              <Input
                id="proj-role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="Full-Stack Developer"
                className="rounded-none text-xs"
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor="proj-desc" className="text-xs">
                Description
              </Label>
              <textarea
                id="proj-desc"
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Compares JSON API responses to catch breaking changes..."
                className="w-full rounded-none border border-neutral-200 bg-neutral-50 p-2.5 text-xs text-neutral-900 outline-none focus:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100"
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor="proj-highlights" className="text-xs">
                Highlights (one bullet per line)
              </Label>
              <textarea
                id="proj-highlights"
                rows={3}
                value={highlightsText}
                onChange={(e) => setHighlightsText(e.target.value)}
                placeholder={
                  "Detects breaking field removals.\nGenerates compatibility reports."
                }
                className="w-full rounded-none border border-neutral-200 bg-neutral-50 p-2.5 text-xs text-neutral-900 outline-none focus:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100"
              />
            </div>

            {/* Stack Dropdown + Add Skill Button */}
            <div className="space-y-2">
              <Label htmlFor="proj-stack-select" className="text-xs">
                Stack
              </Label>
              <div className="flex gap-2">
                <select
                  id="proj-stack-select"
                  value={selectedSkill}
                  onChange={(e) => setSelectedSkill(e.target.value)}
                  className="h-9 flex-1 rounded-none border border-neutral-200 bg-neutral-50 px-2.5 text-xs text-neutral-900 outline-none focus:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100"
                >
                  {AVAILABLE_SKILLS.map((skill) => (
                    <option key={skill} value={skill}>
                      {skill}
                    </option>
                  ))}
                </select>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleAddSkill}
                  className="h-9 rounded-none border-neutral-200 px-3 text-xs dark:border-neutral-700"
                >
                  <Plus className="mr-1 h-3.5 w-3.5" /> Add Skill
                </Button>
              </div>

              {stack.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {stack.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1 border border-neutral-200 bg-neutral-50 px-2 py-0.5 text-[10px] text-neutral-700 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300"
                    >
                      {skill}
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(skill)}
                        aria-label={`Remove ${skill}`}
                        className="text-neutral-400 hover:text-red-600"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* 3 Optional Links with Show/Hide Checkboxes */}
            <div className="space-y-3 border-t border-neutral-200 pt-3 dark:border-neutral-800">
              <div className="space-y-1.5">
                <label className="flex cursor-pointer items-center gap-2 text-xs text-neutral-700 dark:text-neutral-300">
                  <input
                    type="checkbox"
                    checked={showSite}
                    onChange={(e) => setShowSite(e.target.checked)}
                    className="h-3.5 w-3.5 accent-neutral-900 dark:accent-neutral-100"
                  />
                  Show &ldquo;View Site&rdquo; button
                </label>
                {showSite && (
                  <Input
                    value={siteUrl}
                    onChange={(e) => setSiteUrl(e.target.value)}
                    placeholder="https://contractlens-tool.vercel.app"
                    className="rounded-none text-xs"
                  />
                )}
              </div>

              <div className="space-y-1.5">
                <label className="flex cursor-pointer items-center gap-2 text-xs text-neutral-700 dark:text-neutral-300">
                  <input
                    type="checkbox"
                    checked={showGithub}
                    onChange={(e) => setShowGithub(e.target.checked)}
                    className="h-3.5 w-3.5 accent-neutral-900 dark:accent-neutral-100"
                  />
                  Show &ldquo;View GitHub&rdquo; button
                </label>
                {showGithub && (
                  <Input
                    value={githubUrl}
                    onChange={(e) => setGithubUrl(e.target.value)}
                    placeholder="https://github.com/Raviee21/..."
                    className="rounded-none text-xs"
                  />
                )}
              </div>

              <div className="space-y-1.5">
                <label className="flex cursor-pointer items-center gap-2 text-xs text-neutral-700 dark:text-neutral-300">
                  <input
                    type="checkbox"
                    checked={showViewMore}
                    onChange={(e) => setShowViewMore(e.target.checked)}
                    className="h-3.5 w-3.5 accent-neutral-900 dark:accent-neutral-100"
                  />
                  Show &ldquo;View More&rdquo; button (LinkedIn post)
                </label>
                {showViewMore && (
                  <Input
                    value={viewMoreUrl}
                    onChange={(e) => setViewMoreUrl(e.target.value)}
                    placeholder="https://www.linkedin.com/posts/..."
                    className="rounded-none text-xs"
                  />
                )}
              </div>
            </div>

            {/* Project Image Upload */}
            <div className="space-y-1">
              <Label htmlFor="proj-img" className="text-xs">
                Project Image
              </Label>
              <label
                htmlFor="proj-img"
                className="flex h-20 cursor-pointer items-center justify-center gap-2 border border-dashed border-neutral-300 bg-neutral-50 text-xs text-neutral-500 transition-colors hover:border-neutral-500 dark:border-neutral-700 dark:bg-neutral-950"
              >
                {isUploadingImage ? (
                  <span>Uploading image…</span>
                ) : imageUrl ? (
                  <img
                    src={resolveAssetUrl(imageUrl)}
                    alt="Preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <>
                    <Upload className="h-4 w-4" /> Upload screenshot
                  </>
                )}
              </label>
              {imageUploadError && (
                <p role="alert" className="text-[11px] text-red-600">
                  {imageUploadError}
                </p>
              )}
              <input
                id="proj-img"
                type="file"
                accept="image/png,image/jpeg,image/webp,image/svg+xml"
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>

            <div className="flex gap-2">
              <Button
                type="submit"
                className="flex-1 rounded-none bg-neutral-900 text-xs text-white hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900"
              >
                {editingId ? (
                  <>
                    <Save className="mr-1.5 h-3.5 w-3.5" /> Update Project
                  </>
                ) : (
                  <>
                    <Plus className="mr-1.5 h-3.5 w-3.5" /> Add Project
                  </>
                )}
              </Button>
              {editingId && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={resetForm}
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
            Current Projects
          </CardTitle>
          <CardDescription className="text-xs">
            {projects.length} total items
          </CardDescription>
        </CardHeader>
        <CardContent className="divide-y divide-neutral-200 dark:divide-neutral-800">
          {projects.map((p) => (
            <div
              key={p.id}
              className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0"
            >
              <div className="flex items-start gap-3">
                {p.imageUrl && (
                  <img
                    src={resolveAssetUrl(p.imageUrl)}
                    alt={p.title}
                    className="h-10 w-14 border border-neutral-200 object-cover dark:border-neutral-800"
                  />
                )}
                <div>
                  <p className="font-sans text-sm font-semibold">{p.title}</p>
                  <p className="text-[11px] text-neutral-500">
                    {p.role} · {p.stack.join(", ")}
                  </p>
                  {p.description && (
                    <p className="mt-1 text-[11px] text-neutral-600 dark:text-neutral-400">
                      {p.description}
                    </p>
                  )}
                  <div className="mt-1.5 flex flex-wrap gap-1.5 text-[10px] text-neutral-500">
                    {p.showSite && (
                      <span className="border border-neutral-200 px-1.5 py-0.5 dark:border-neutral-700">
                        Site ✓
                      </span>
                    )}
                    {p.showGithub && (
                      <span className="border border-neutral-200 px-1.5 py-0.5 dark:border-neutral-700">
                        GitHub ✓
                      </span>
                    )}
                    {p.showViewMore && (
                      <span className="border border-neutral-200 px-1.5 py-0.5 dark:border-neutral-700">
                        View More ✓
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => handleEdit(p)}
                  aria-label={`Edit ${p.title}`}
                  className="p-1.5 text-neutral-400 transition-colors hover:text-neutral-900 dark:hover:text-neutral-100"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(p.id)}
                  aria-label={`Delete ${p.title}`}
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
