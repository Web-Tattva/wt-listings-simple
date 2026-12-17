import { Badge, Button, Image, SmartLink } from "@/components/primitives";
import { listingPath } from "@/lib/routes";
import type { ListingCardItem, ListingStatus, UiStrings } from "@/lib/schema";
import { cn } from "@/lib/utils";

import { ListingCardActions } from "./listing-card-actions";

const STATUS_BADGE_CLASS: Record<ListingStatus, string> = {
  featured: "bg-primary text-primary-foreground",
  new: "bg-success text-white",
  available: "bg-secondary text-secondary-foreground",
  sold: "bg-destructive text-destructive-foreground",
};

type ListingCardProps = {
  listing: ListingCardItem;
  ui: UiStrings["listing"];
  viewDetailsLabel: string;
  businessName: string;
  layout?: "grid" | "list";
  priorityImage?: boolean;
};

export function ListingCard({
  listing,
  ui,
  viewDetailsLabel,
  businessName,
  layout = "grid",
  priorityImage = false,
}: ListingCardProps) {
  const detailHref = listingPath(listing.slug);
  const badgeLabel = ui.badges[listing.status];
  const isList = layout === "list";

  return (
    <article
      className={cn(
        "group flex overflow-hidden rounded-lg border bg-card transition-shadow duration-200 hover:shadow-md",
        isList ? "flex-col sm:flex-row" : "flex-col",
      )}
    >
      <SmartLink
        href={detailHref}
        className={cn(
          "relative block shrink-0 overflow-hidden bg-muted",
          isList ? "aspect-[4/3] sm:w-64" : "aspect-[4/3] w-full",
        )}
      >
        <Image
          image={listing.image}
          preload={priorityImage}
          sizes={isList ? "(max-width: 640px) 100vw, 256px" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"}
          className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <span
          className={cn(
            "absolute top-2.5 left-2.5 rounded px-2 py-0.5 text-xs font-semibold tracking-wide",
            STATUS_BADGE_CLASS[listing.status],
          )}
        >
          {badgeLabel}
        </span>
      </SmartLink>

      <div className="flex flex-1 flex-col justify-between gap-3 p-4">
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
              <Badge variant="outline" className="font-normal">
                {listing.category}
              </Badge>
              <Badge variant="secondary" className="font-normal">
                {listing.purpose}
              </Badge>
              <span>· {listing.areaName}</span>
            </div>
            <p className="font-heading text-base font-bold text-primary sm:text-lg whitespace-nowrap">
              {listing.priceLabel}
            </p>
          </div>

          <h3 className="font-heading text-base font-semibold leading-snug">
            <SmartLink href={detailHref} className="hover:text-primary hover:underline">
              {listing.title}
            </SmartLink>
          </h3>

          <p className="line-clamp-2 text-sm text-muted-foreground">{listing.summary}</p>

          <dl className="grid grid-cols-2 gap-x-3 gap-y-1 border-t pt-2.5 text-xs">
            {listing.specs.slice(0, 4).map((spec) => (
              <div key={spec.label} className="flex items-center justify-between gap-1 truncate">
                <dt className="text-muted-foreground">{spec.label}:</dt>
                <dd className="font-medium text-foreground truncate">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex items-center justify-between gap-2 border-t pt-3">
          <ListingCardActions
            slug={listing.slug}
            title={listing.title}
            priceLabel={listing.priceLabel}
            areaName={listing.areaName}
            businessName={businessName}
            saveLabel={ui.saveLabel}
            savedLabel={ui.savedLabel}
            compareLabel={ui.compareLabel}
            comparedLabel={ui.comparedLabel}
            compareMaxNote={ui.compareMaxNote}
            shareWhatsAppLabel={ui.shareWhatsApp}
            shareMessageTemplate={ui.shareMessageTemplate}
          />
          <Button asChild size="sm" variant="outline" className="h-9">
            <SmartLink href={detailHref}>{viewDetailsLabel}</SmartLink>
          </Button>
        </div>
      </div>
    </article>
  );
}
