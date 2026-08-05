import type { Metadata } from "next";
import SupportPageClient from "./SupportPageClient";

export const metadata: Metadata = {
  title: "Support | Kichacha",
  description:
    "Get help with Kichacha. Open a support ticket or check the status of an existing request.",
};

export default function SupportPage() {
  return <SupportPageClient />;
}
