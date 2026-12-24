import { useEffect, useState, type FormEvent } from "react";
import { Check, Save } from "lucide-react";
import { apiClient } from "@/lib/apiClient";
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

export function ContactTab() {
  const [form, setForm] = useState({
    contactHeading: "Let's build something together.",
    contactText:
      "Currently open to software engineering internships, backend/full-stack collaborations, and open-source projects.",
    email: "ravishannov21@gmail.com",
    phone: "+94 71 949 5222",
    location: "Galle, Sri Lanka",
  });
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    apiClient
      .get("/api/admin/contact")
      .then(({ data }) => {
        if (data) setForm((prev) => ({ ...prev, ...data }));
      })
      .catch(() => {
        // Keep defaults while backend is offline
      });
  }, []);

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await apiClient.put("/api/admin/contact", form);
      setSaved(true);
      window.setTimeout(() => setSaved(false), 2000);
    } catch {
      setError("Could not save the contact section. Check the email address.");
    }
  };

  const update = (key: keyof typeof form, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  return (
    <Card className="rounded-none border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
      <CardHeader>
        <CardTitle className="font-sans text-base">
          Edit Contact Section
        </CardTitle>
        <CardDescription className="text-xs">
          Changes are published to the portfolio after saving.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSave} className="max-w-2xl space-y-4">
          {error && <p role="alert" className="text-xs text-red-600">{error}</p>}
          <div className="space-y-1">
            <Label htmlFor="contact-heading" className="text-xs">
              Heading
            </Label>
            <Input
              id="contact-heading"
              value={form.contactHeading}
              onChange={(e) => update("contactHeading", e.target.value)}
              className="rounded-none text-xs"
            />
          </div>

          <div className="space-y-1">
            <Label htmlFor="contact-subtext" className="text-xs">
              Subtext
            </Label>
            <textarea
              id="contact-subtext"
              rows={2}
              value={form.contactText}
              onChange={(e) => update("contactText", e.target.value)}
              className="w-full rounded-none border border-neutral-200 bg-neutral-50 p-2.5 text-xs dark:border-neutral-800 dark:bg-neutral-950"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <Label htmlFor="contact-email" className="text-xs">
                Email
              </Label>
              <Input
                id="contact-email"
                type="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                className="rounded-none text-xs"
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="contact-phone" className="text-xs">
                Phone
              </Label>
              <Input
                id="contact-phone"
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
                className="rounded-none text-xs"
              />
            </div>
          </div>

          <div className="space-y-1">
            <Label htmlFor="contact-location" className="text-xs">
              Location
            </Label>
            <Input
              id="contact-location"
              value={form.location}
              onChange={(e) => update("location", e.target.value)}
              className="rounded-none text-xs"
            />
          </div>

          <Button
            type="submit"
            className="rounded-none bg-neutral-900 px-5 text-xs text-white hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900"
          >
            {saved ? (
              <>
                <Check className="mr-1.5 h-3.5 w-3.5" /> Saved
              </>
            ) : (
              <>
                <Save className="mr-1.5 h-3.5 w-3.5" /> Save Contact
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
