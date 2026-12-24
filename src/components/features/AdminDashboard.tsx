import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Award,
  FolderGit2,
  Home,
  Layers,
  LogOut,
  Mail,
  User,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/useAuth";
import { apiClient } from "@/lib/apiClient";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProjectsTab, type AdminProject } from "@/components/admin/ProjectsTab";
import { SkillsTab, type AdminSkill } from "@/components/admin/SkillsTab";
import { CertificationsTab, type AdminCert } from "@/components/admin/CertificationsTab";
import { AboutTab } from "@/components/admin/AboutTab";
import { HomeTab } from "@/components/admin/HomeTab";
import { ContactTab } from "@/components/admin/ContactTab";
import type { Certification, Project, Skill } from "@/types/api";

const toAdminProject = (project: Project): AdminProject => ({
  ...project,
  id: String(project.id),
  showViewMore: project.showMore,
  viewMoreUrl: project.moreUrl,
});

const toProjectPayload = (project: AdminProject) => ({
  title: project.title,
  role: project.role || null,
  description: project.description || null,
  highlights: project.highlights,
  stack: project.stack,
  showSite: project.showSite,
  siteUrl: project.showSite ? project.siteUrl || null : null,
  showGithub: project.showGithub,
  githubUrl: project.showGithub ? project.githubUrl || null : null,
  showMore: project.showViewMore,
  moreUrl: project.showViewMore ? project.viewMoreUrl || null : null,
  imageUrl: project.imageUrl || null,
});

const toAdminSkill = (skill: Skill): AdminSkill => ({ ...skill, id: String(skill.id) });
const toAdminCert = (certification: Certification): AdminCert => ({
  ...certification,
  id: String(certification.id),
  date: certification.issued || "",
});

export function AdminDashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [projects, setProjects] = useState<AdminProject[]>([]);
  const [skills, setSkills] = useState<AdminSkill[]>([]);
  const [certs, setCerts] = useState<AdminCert[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([
      apiClient.get<Project[]>("/api/admin/projects"),
      apiClient.get<Skill[]>("/api/admin/skills"),
      apiClient.get<Certification[]>("/api/admin/certifications"),
    ])
      .then(([projectResponse, skillResponse, certResponse]) => {
        setProjects(projectResponse.data.map(toAdminProject));
        setSkills(skillResponse.data.map(toAdminSkill));
        setCerts(certResponse.data.map(toAdminCert));
      })
      .catch(() => setError("Could not load dashboard data. Please sign in again and retry."));
  }, []);

  const handleLogout = () => { logout(); navigate("/", { replace: true }); };
  const addProject = async (project: AdminProject) => {
    const { data } = await apiClient.post<Project>("/api/admin/projects", toProjectPayload(project));
    setProjects((current) => [...current, toAdminProject(data)]);
  };
  const updateProject = async (project: AdminProject) => {
    const { data } = await apiClient.put<Project>(`/api/admin/projects/${project.id}`, toProjectPayload(project));
    setProjects((current) => current.map((item) => item.id === project.id ? toAdminProject(data) : item));
  };
  const deleteProject = async (id: string) => {
    await apiClient.delete(`/api/admin/projects/${id}`);
    setProjects((current) => current.filter((item) => item.id !== id));
  };
  const addSkill = async (skill: AdminSkill) => {
    const { data } = await apiClient.post<Skill>("/api/admin/skills", { name: skill.name, logoUrl: skill.logoUrl });
    setSkills((current) => [...current, toAdminSkill(data)]);
  };
  const deleteSkill = async (id: string) => {
    await apiClient.delete(`/api/admin/skills/${id}`);
    setSkills((current) => current.filter((item) => item.id !== id));
  };
  const addCert = async (cert: AdminCert) => {
    const { data } = await apiClient.post<Certification>("/api/admin/certifications", {
      name: cert.name, issuer: cert.issuer, issued: cert.date || null, credentialUrl: cert.credentialUrl || null,
    });
    setCerts((current) => [...current, toAdminCert(data)]);
  };
  const updateCert = async (cert: AdminCert) => {
    const { data } = await apiClient.put<Certification>(`/api/admin/certifications/${cert.id}`, {
      name: cert.name, issuer: cert.issuer, issued: cert.date || null, credentialUrl: cert.credentialUrl || null,
    });
    setCerts((current) => current.map((item) => item.id === cert.id ? toAdminCert(data) : item));
  };
  const deleteCert = async (id: string) => {
    await apiClient.delete(`/api/admin/certifications/${id}`);
    setCerts((current) => current.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-mono text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-neutral-200 bg-white px-6 py-4 dark:border-neutral-800 dark:bg-neutral-900">
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center gap-1.5 text-xs text-neutral-500 hover:text-neutral-900"><ArrowLeft className="h-3.5 w-3.5" /> Portfolio</Link>
          <span>/</span><h1 className="font-sans text-sm font-bold">Admin Dashboard</h1>
        </div>
        <Button onClick={handleLogout} variant="outline" size="sm" className="rounded-none text-xs"><LogOut className="mr-1.5 h-3.5 w-3.5" /> Logout</Button>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-6 py-10">
        {error && <p role="alert" className="text-xs text-red-600">{error}</p>}
        <Tabs defaultValue="home" className="space-y-6">
          <TabsList className="rounded-none border border-neutral-200 bg-white p-1 dark:border-neutral-800 dark:bg-neutral-900">
            <TabsTrigger value="home" className="rounded-none text-xs"><Home className="mr-1.5 h-3.5 w-3.5" /> Home</TabsTrigger>
            <TabsTrigger value="projects" className="rounded-none text-xs"><FolderGit2 className="mr-1.5 h-3.5 w-3.5" /> Projects</TabsTrigger>
            <TabsTrigger value="skills" className="rounded-none text-xs"><Layers className="mr-1.5 h-3.5 w-3.5" /> Skills</TabsTrigger>
            <TabsTrigger value="certifications" className="rounded-none text-xs"><Award className="mr-1.5 h-3.5 w-3.5" /> Certifications</TabsTrigger>
            <TabsTrigger value="about" className="rounded-none text-xs"><User className="mr-1.5 h-3.5 w-3.5" /> About</TabsTrigger>
            <TabsTrigger value="contact" className="rounded-none text-xs"><Mail className="mr-1.5 h-3.5 w-3.5" /> Contact</TabsTrigger>
          </TabsList>
          <TabsContent value="home"><HomeTab /></TabsContent>
          <TabsContent value="projects"><ProjectsTab projects={projects} onAdd={(project) => { void addProject(project).catch(() => setError("Could not save the project.")); }} onUpdate={(project) => { void updateProject(project).catch(() => setError("Could not update the project.")); }} onDelete={(id) => { void deleteProject(id).catch(() => setError("Could not delete the project.")); }} /></TabsContent>
          <TabsContent value="skills"><SkillsTab skills={skills} onAdd={(skill) => { void addSkill(skill).catch(() => setError("Could not save the skill.")); }} onDelete={(id) => { void deleteSkill(id).catch(() => setError("Could not delete the skill.")); }} /></TabsContent>
          <TabsContent value="certifications"><CertificationsTab certs={certs} onAdd={(cert) => { void addCert(cert).catch(() => setError("Could not save the certification.")); }} onUpdate={(cert) => { void updateCert(cert).catch(() => setError("Could not update the certification.")); }} onDelete={(id) => { void deleteCert(id).catch(() => setError("Could not delete the certification.")); }} /></TabsContent>
          <TabsContent value="about"><AboutTab /></TabsContent>
          <TabsContent value="contact"><ContactTab /></TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
