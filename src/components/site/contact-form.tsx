import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Check, LoaderCircle } from "lucide-react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { BRAND, INDUSTRIES } from "@/content/site";
import { enquirySchema, PRODUCTS, type Enquiry } from "@/lib/enquiry";
import { submitEnquiry } from "@/lib/enquiry.functions";

const field = "h-12 rounded-lg bg-background px-4 text-base md:text-base";
const BUSINESS_TYPES = [...INDUSTRIES, "Other"];
const PRODUCT_OPTIONS = PRODUCTS.map((product) => ({ value: product.id, label: product.label }));

export function ContactForm({ product }: { product: string }) {
  const send = useServerFn(submitEnquiry);
  const form = useForm<Enquiry>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: "",
      email: "",
      businessName: "",
      phone: "",
      businessType: "",
      product,
      message: "",
      trap: "",
    },
  });
  const mutation = useMutation({
    mutationFn: async (data: Enquiry) => {
      const result = await send({ data });
      if (!result.ok) throw new Error("Enquiry was not saved");
    },
  });

  if (mutation.isSuccess) {
    return (
      <div
        role="status"
        className="flex min-h-96 flex-col items-center justify-center rounded-2xl border bg-card p-8 text-center"
      >
        <span className="grid size-16 place-items-center rounded-full bg-primary text-primary-foreground">
          <Check className="size-7" aria-hidden="true" />
        </span>
        <h2 className="mt-5 text-2xl">Message sent</h2>
        <p className="mt-3 max-w-sm text-muted-foreground">
          Thank you. Your message has been emailed to our team. We will reply to the email or phone
          number you provided.
        </p>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form
        noValidate
        onSubmit={form.handleSubmit((data) => {
          if (!mutation.isPending) mutation.mutate(data);
        })}
        className="relative grid gap-5 rounded-2xl border bg-card p-6 sm:grid-cols-2 md:p-9"
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field: input }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input autoComplete="name" className={field} {...input} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field: input }) => (
            <FormItem>
              <FormLabel>Email address</FormLabel>
              <FormControl>
                <Input type="email" autoComplete="email" className={field} {...input} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="businessName"
          render={({ field: input }) => (
            <FormItem>
              <FormLabel>Business name (optional)</FormLabel>
              <FormControl>
                <Input autoComplete="organization" className={field} {...input} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="phone"
          render={({ field: input }) => (
            <FormItem>
              <FormLabel>Phone</FormLabel>
              <FormControl>
                <Input type="tel" autoComplete="tel" className={field} {...input} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="businessType"
          render={({ field: input }) => (
            <FormItem>
              <FormLabel>Business type</FormLabel>
              <Options
                value={input.value}
                onChange={input.onChange}
                options={BUSINESS_TYPES.map((type) => ({ value: type, label: type }))}
              />
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="product"
          render={({ field: input }) => (
            <FormItem className="sm:col-span-2">
              <FormLabel>Juno AI plan</FormLabel>
              <Options value={input.value} onChange={input.onChange} options={PRODUCT_OPTIONS} />
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="message"
          render={({ field: input }) => (
            <FormItem className="sm:col-span-2">
              <FormLabel>Message (optional)</FormLabel>
              <FormControl>
                <Textarea
                  rows={5}
                  className="rounded-lg bg-background px-4 py-3 text-base md:text-base"
                  {...input}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="absolute -left-[9999px]" aria-hidden="true">
          <input tabIndex={-1} autoComplete="off" data-testid="trap" {...form.register("trap")} />
        </div>
        <div className="sm:col-span-2">
          <Button type="submit" size="lg" className="w-full" disabled={mutation.isPending}>
            {mutation.isPending && <LoaderCircle className="animate-spin" aria-hidden="true" />}
            {mutation.isPending ? "Sending" : "Send message"}
          </Button>
          {mutation.isError && (
            <p role="alert" className="mt-4 text-destructive">
              Your message wasn't sent. Please try again, or email us at{" "}
              <a href={BRAND.emailHref} className="underline underline-offset-2">
                {BRAND.email}
              </a>
              .
            </p>
          )}
        </div>
      </form>
    </Form>
  );
}

function Options({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div>
      {" "}
      <Select value={value} onValueChange={onChange}>
        <FormControl>
          <SelectTrigger className={field}>
            <SelectValue placeholder="Choose one" />
          </SelectTrigger>
        </FormControl>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value} className="py-2.5 text-base">
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
