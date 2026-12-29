import { z } from "zod";

export const PRODUCTS = [
  { id: "whatsapp-automation", label: "WhatsApp Automation" },
  { id: "sales-pipeline", label: "AI-Powered Sales Pipeline" },
  { id: "seo-audit", label: "SEO Audit and Keyword Optimization" },
  { id: "social-engagement", label: "Social Media Engagement" },
  { id: "task-workflow", label: "Task and Team Workflow" },
  { id: "juno-ai", label: "Juno AI" },
  { id: "not-sure", label: "Not sure yet" },
] as const;

export type ProductId = (typeof PRODUCTS)[number]["id"];

export function findProduct(id: string | undefined) {
  return PRODUCTS.find((product) => product.id === id);
}

export const enquirySchema = z.object({
  kind: z.enum(["enquiry", "waitlist"]),
  name: z.string().trim().min(1, "Please enter your name").max(100, "Please use a shorter name"),
  businessName: z.string().trim().max(150, "Please use a shorter business name"),
  phone: z
    .string()
    .trim()
    .max(25, "Please check this phone number")
    .regex(/^\+?[\d\s()-]+$/, "Please enter a valid phone number")
    .refine((value) => {
      const digits = value.replace(/\D/g, "").length;
      return digits >= 10 && digits <= 15;
    }, "Please enter a phone number with at least 10 digits"),
  businessType: z.string().min(1, "Please choose your business type").max(60),
  product: z
    .string()
    .min(1, "Please choose a product")
    .refine((id) => id === "" || findProduct(id) !== undefined, "Please choose a product"),
  message: z.string().trim().max(1500, "Please keep your message under 1,500 characters"),
  /** Hidden field: people leave it empty, bots tend to fill it. */
  trap: z.string().max(200),
});

export type Enquiry = z.infer<typeof enquirySchema>;
