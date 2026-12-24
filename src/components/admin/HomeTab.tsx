import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { Check, Save, Upload } from "lucide-react";
import { apiClient, resolveAssetUrl, uploadFile } from "@/lib/apiClient";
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

export function HomeTab() {
  const [form, setForm] = useState({
    headline: "Backend & Full-Stack Engineer.",
    name: "Ravishan Liyanage",
    bioLine1:
      "Second-year CS undergraduate at University of Sri Jayewardenepura building APIs and web apps with Java, Spring Boot, SQL, and React.",
    bioLine2:
      "Currently exploring Python, Generative AI, and RAG pipelines—creator of ContractLens and SkillProof.",
    roleText: "software engineer.",
    ctaLabel: "View Projects",
    githubUrl: "https://github.com/Raviee21",
    githubHandle: "@Raviee21",
    linkedinUrl: "https://www.linkedin.com/in/ravishan-liyanage",
    resumeUrl: "/Ravishan_Liyanage_ATS_CV.pdf",
    statusText: "Open to SWE Internships",
    featuredTitle: "ContractLens",
    featuredDesc:
      "API breaking change detector comparing JSON responses with compatibility reports & change history.",
    featuredUrl: "https://contractlens-tool.vercel.app",
    featuredImage: "",
    avatarUrl: "/profile-picture.jpg",
  });

  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [isUploadingCv, setIsUploadingCv] = useState(false);

  useEffect(() => {
    apiClient
      .get("/api/admin/home")
      .then(({ data }) => {
        if (!data) return;
        setForm({
          headline: data.headline ?? "",
          name: data.displayName ?? "",
          bioLine1: data.bioLine1 ?? "",
          bioLine2: data.bioLine2 ?? "",
          roleText: data.roleText ?? "software engineer.",
          ctaLabel: data.ctaText ?? "",
          githubUrl: data.githubUrl ?? "",
          githubHandle: data.githubHandle ?? "",
          linkedinUrl: data.linkedinUrl ?? "",
          resumeUrl: data.cvUrl ?? "",
          statusText: data.statusText ?? "",
          featuredTitle: data.featuredTitle ?? "",
          featuredDesc: data.featuredDescription ?? "",
          featuredUrl: data.featuredLiveUrl ?? "",
          featuredImage: data.featuredImageUrl ?? "",
          avatarUrl: data.avatarUrl ?? "",
        });
      })
      .catch(() => setError("Could not load the current home content."));
  }, []);

  const handleAvatarUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const avatarUrl = await uploadFile(file);
      setForm((prev) => ({ ...prev, avatarUrl }));
    } catch {
      setError("Avatar upload failed. Use a PNG, JPG, WEBP, or SVG under 5 MB.");
    }
  };

  const handleFeaturedImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const featuredImage = await uploadFile(file);
      setForm((prev) => ({ ...prev, featuredImage }));
    } catch {
      setError("Image upload failed. Use a PNG, JPG, WEBP, or SVG under 5 MB.");
    }
  };

  const handleCvUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== "application/pdf" || file.size > 5 * 1024 * 1024) {
      setError("CV upload failed. Choose a PDF file under 5 MB.");
      e.target.value = "";
      return;
    }
    setError("");
    setIsUploadingCv(true);
    try {
      const resumeUrl = await uploadFile(file);
      setForm((prev) => ({ ...prev, resumeUrl }));
    } catch {
      setError("CV upload failed. Choose a valid PDF file under 5 MB.");
    } finally {
      setIsUploadingCv(false);
      e.target.value = "";
    }
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await apiClient.put("/api/admin/home", {
        headline: form.headline,
        displayName: form.name,
        bioLine1: form.bioLine1,
        bioLine2: form.bioLine2,
        roleText: form.roleText,
        ctaText: form.ctaLabel,
        cvUrl: form.resumeUrl || null,
        avatarUrl: form.avatarUrl || null,
        statusText: form.statusText,
        githubHandle: form.githubHandle,
        githubUrl: form.githubUrl || null,
        linkedinUrl: form.linkedinUrl || null,
        featuredTitle: form.featuredTitle,
        featuredDescription: form.featuredDesc,
        featuredLiveUrl: form.featuredUrl || null,
        featuredImageUrl: form.featuredImage || null,
      });
      setSaved(true);
      window.setTimeout(() => setSaved(false), 2000);
    } catch {
      setError("Could not save the home section. Check the required fields and links.");
    }
  };

  const update = (key: keyof typeof form, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {error && <p role="alert" className="text-xs text-red-600">{error}</p>}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Hero Bio & Avatar */}
        <Card className="rounded-none border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900 lg:col-span-7">
          <CardHeader>
            <CardTitle className="font-sans text-base">
              Hero Bio &amp; Avatar
            </CardTitle>
            <CardDescription className="text-xs">
              Edit the main headline, intro paragraphs, and profile image.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <img
                src={resolveAssetUrl(form.avatarUrl)}
                alt="Avatar preview"
                className="h-16 w-16 rounded-full border border-neutral-200 object-cover dark:border-neutral-700"
              />
              <div>
                <label
                  htmlFor="home-avatar"
                  className="inline-flex h-8 cursor-pointer items-center gap-1.5 border border-neutral-200 bg-neutral-50 px-3 text-xs text-neutral-700 hover:border-neutral-400 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-300"
                >
                  <Upload className="h-3.5 w-3.5" /> Change Avatar
                </label>
                <input
                  id="home-avatar"
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarUpload}
                  className="hidden"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <Label htmlFor="home-headline" className="text-xs">
                  Headline
                </Label>
                <Input
                  id="home-headline"
                  value={form.headline}
                  onChange={(e) => update("headline", e.target.value)}
                  className="rounded-none text-xs"
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="home-name" className="text-xs">
                  Display Name
                </Label>
                <Input
                  id="home-name"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  className="rounded-none text-xs"
                />
              </div>
            </div>

            <div className="space-y-1">
              <Label htmlFor="home-bio1" className="text-xs">
                Bio Line 1
              </Label>
              <textarea
                id="home-bio1"
                rows={2}
                value={form.bioLine1}
                onChange={(e) => update("bioLine1", e.target.value)}
                className="w-full rounded-none border border-neutral-200 bg-neutral-50 p-2.5 text-xs dark:border-neutral-800 dark:bg-neutral-950"
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor="home-role" className="text-xs">
                Intro Role Text
              </Label>
              <Input
                id="home-role"
                value={form.roleText}
                onChange={(e) => update("roleText", e.target.value)}
                placeholder="software engineer."
                className="rounded-none text-xs"
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor="home-bio2" className="text-xs">
                Bio Line 2
              </Label>
              <textarea
                id="home-bio2"
                rows={2}
                value={form.bioLine2}
                onChange={(e) => update("bioLine2", e.target.value)}
                className="w-full rounded-none border border-neutral-200 bg-neutral-50 p-2.5 text-xs dark:border-neutral-800 dark:bg-neutral-950"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <Label htmlFor="home-cta" className="text-xs">
                  CTA Button Text
                </Label>
                <Input
                  id="home-cta"
                  value={form.ctaLabel}
                  onChange={(e) => update("ctaLabel", e.target.value)}
                  className="rounded-none text-xs"
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="home-cv" className="text-xs">
                  CV PDF
                </Label>
                <label
                  htmlFor="home-cv"
                  className="flex h-10 cursor-pointer items-center gap-2 border border-dashed border-neutral-300 bg-neutral-50 px-3 text-xs text-neutral-500 transition-colors hover:border-neutral-500 dark:border-neutral-700 dark:bg-neutral-950"
                >
                  <Upload className="h-3.5 w-3.5" />
                  {isUploadingCv
                    ? "Uploading CV…"
                    : form.resumeUrl
                      ? "Replace uploaded CV"
                      : "Upload CV PDF"}
                </label>
                <input
                  id="home-cv"
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={handleCvUpload}
                  className="hidden"
                />
                {form.resumeUrl && !isUploadingCv && (
                  <p className="truncate text-[10px] text-neutral-500">
                    Current CV uploaded
                  </p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Right: Bento Grid & Links */}
        <Card className="rounded-none border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900 lg:col-span-5">
          <CardHeader>
            <CardTitle className="font-sans text-base">
              Bento Grid &amp; Links
            </CardTitle>
            <CardDescription className="text-xs">
              Edit your status badge, featured project, and profile URLs.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-1">
              <Label htmlFor="home-status" className="text-xs">
                Status Text
              </Label>
              <Input
                id="home-status"
                value={form.statusText}
                onChange={(e) => update("statusText", e.target.value)}
                className="rounded-none text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <Label htmlFor="home-gh-handle" className="text-xs">
                  GitHub Handle
                </Label>
                <Input
                  id="home-gh-handle"
                  value={form.githubHandle}
                  onChange={(e) => update("githubHandle", e.target.value)}
                  className="rounded-none text-xs"
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="home-gh-url" className="text-xs">
                  GitHub URL
                </Label>
                <Input
                  id="home-gh-url"
                  value={form.githubUrl}
                  onChange={(e) => update("githubUrl", e.target.value)}
                  className="rounded-none text-xs"
                />
              </div>
            </div>

            <div className="space-y-1">
              <Label htmlFor="home-linkedin" className="text-xs">
                LinkedIn URL
              </Label>
              <Input
                id="home-linkedin"
                value={form.linkedinUrl}
                onChange={(e) => update("linkedinUrl", e.target.value)}
                className="rounded-none text-xs"
              />
            </div>

            <div className="space-y-2 border-t border-neutral-200 pt-3 dark:border-neutral-800">
              <p className="text-[10px] uppercase tracking-wider text-neutral-500">
                Featured Project Card
              </p>
              <div className="space-y-1">
                <Label htmlFor="feat-title" className="text-xs">
                  Title
                </Label>
                <Input
                  id="feat-title"
                  value={form.featuredTitle}
                  onChange={(e) => update("featuredTitle", e.target.value)}
                  className="rounded-none text-xs"
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="feat-desc" className="text-xs">
                  Description
                </Label>
                <textarea
                  id="feat-desc"
                  rows={2}
                  value={form.featuredDesc}
                  onChange={(e) => update("featuredDesc", e.target.value)}
                  className="w-full rounded-none border border-neutral-200 bg-neutral-50 p-2.5 text-xs dark:border-neutral-800 dark:bg-neutral-950"
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="feat-url" className="text-xs">
                  Live URL
                </Label>
                <Input
                  id="feat-url"
                  value={form.featuredUrl}
                  onChange={(e) => update("featuredUrl", e.target.value)}
                  className="rounded-none text-xs"
                />
              </div>
              <div className="space-y-1">
                <Label htmlFor="feat-img" className="text-xs">
                  Featured Project Image
                </Label>
                <label
                  htmlFor="feat-img"
                  className="flex h-24 cursor-pointer items-center justify-center gap-2 overflow-hidden border border-dashed border-neutral-300 bg-neutral-50 text-xs text-neutral-500 transition-colors hover:border-neutral-500 dark:border-neutral-700 dark:bg-neutral-950"
                >
                  {form.featuredImage ? (
                    <img
                      src={resolveAssetUrl(form.featuredImage)}
                      alt="Featured project preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <>
                      <Upload className="h-4 w-4" /> Upload screenshot
                    </>
                  )}
                </label>
                <input
                  id="feat-img"
                  type="file"
                  accept="image/*"
                  onChange={handleFeaturedImageUpload}
                  className="hidden"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Button
        type="submit"
        className="rounded-none bg-neutral-900 px-6 text-xs text-white hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900"
      >
        {saved ? (
          <>
            <Check className="mr-1.5 h-3.5 w-3.5" /> Saved
          </>
        ) : (
          <>
            <Save className="mr-1.5 h-3.5 w-3.5" /> Save Home Section
          </>
        )}
      </Button>
    </form>
  );
}
