import type { Metadata } from "next";
import { SavedGallery } from "@/components/SavedGallery";

export const metadata: Metadata = { title: "Saved" };

export default function SavedPage() {
  return (
    <section className="pt-4">
      <h1 className="mb-6 text-center text-3xl font-semibold">Saved</h1>
      <SavedGallery />
    </section>
  );
}
