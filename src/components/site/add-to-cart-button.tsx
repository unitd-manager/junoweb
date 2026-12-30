import { useState } from "react";
import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { useCart } from "@/components/site/cart-store";
import type { Billing, PLANS } from "@/content/site";

type PlanId = (typeof PLANS)[number]["id"];

export function AddToCartButton({
  planId,
  planName,
  billing,
}: {
  planId: PlanId;
  planName: string;
  billing: Billing;
}) {
  const { item, addToCart } = useCart();
  const [notice, setNotice] = useState("");
  const isInCart = item?.planId === planId && item.billing === billing;

  return (
    <div className="mt-6">
      <Button
        size="lg"
        variant={planId === "juno-pro" ? "default" : "outline"}
        className="w-full"
        onClick={() => {
          addToCart({ planId, billing });
          setNotice(
            item && item.planId !== planId
              ? `${planName} replaced the previous plan in your cart.`
              : `${planName} added to your cart.`,
          );
        }}
      >
        {isInCart ? "In cart" : "Add to cart"}
      </Button>
      {notice && (
        <p aria-live="polite" className="mt-3 text-sm text-muted-foreground">
          {notice}{" "}
          <Link to="/cart" className="font-semibold text-primary underline underline-offset-2">
            View cart
          </Link>
        </p>
      )}
    </div>
  );
}
