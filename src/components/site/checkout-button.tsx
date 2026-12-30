import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { LoaderCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { BRAND, type Billing, PLANS } from "@/content/site";
import { createStripeCheckoutSession } from "@/lib/checkout.functions";

type PlanId = (typeof PLANS)[number]["id"];

export function CheckoutButton({
  planId,
  planName,
  billing,
}: {
  planId: PlanId;
  planName: string;
  billing: Billing;
}) {
  const startCheckout = useServerFn(createStripeCheckoutSession);
  const mutation = useMutation({
    mutationFn: () => startCheckout({ data: { planId, billing } }),
    onSuccess: ({ url }) => window.location.assign(url),
  });

  return (
    <div className="mt-6">
      <Button
        size="lg"
        className="w-full"
        disabled={mutation.isPending}
        onClick={() => mutation.mutate()}
      >
        {mutation.isPending && <LoaderCircle className="animate-spin" aria-hidden="true" />}
        {mutation.isPending ? "Opening secure checkout" : `Subscribe to ${planName}`}
      </Button>
      {mutation.isError && (
        <p role="alert" className="mt-3 text-sm text-destructive">
          Secure checkout could not be started. Please{" "}
          <a href={BRAND.emailHref} className="underline underline-offset-2">
            email support
          </a>
          .
        </p>
      )}
    </div>
  );
}
