"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Location, LockIcon, PurpleHouseIllus, SearchIcon } from "@repo/icons";
import { Button, Container, Text } from "@repo/ui";
import { AgentCard } from "@/features/home-owner/properties/components/nuggets/agent-card";
import { GuestPropertyDetails } from "../../guest.types";

type ContactActions = { onMessage?: () => void; onCall?: () => void };

export const PropertyAgentCard = ({
  property,
  className,
  onMessage,
  onCall,
}: {
  property: GuestPropertyDetails;
  className?: string;
} & ContactActions) => (
  <Container className={className}>
    <AgentCard
      user={property.lister}
      verified
      roleLabel={property.lister.role}
      onMessage={onMessage}
      onCall={onCall}
    />
  </Container>
);

export const PropertyMapCard = ({
  property,
  className = "",
  onMessage,
  onCall,
}: {
  property: GuestPropertyDetails;
  className?: string;
} & ContactActions) => (
  <Container className={`overflow-hidden rounded-xl bg-surface ${className}`}>
    <Container
      className={`relative w-full overflow-hidden bg-muted lg:h-40 ${property.isAddressShared ? "h-50" : "h-64"}`}
    >
      <Image
        src="/property-map.png"
        alt={
          property.isAddressShared
            ? "Property location map"
            : "Map hidden: exact location not disclosed"
        }
        fill
        className={`object-cover ${property.isAddressShared ? "" : "scale-105 blur-[2px]"}`}
      />
      {property.isAddressShared ? null : <UndisclosedLocationOverlay />}
      {/* On mobile the agent card floats over the map; on desktop it sits above it. */}
      <Container className="absolute inset-x-0 top-1/3 shadow-lg lg:hidden">
        <AgentCard
          user={property.lister}
          verified
          roleLabel={property.lister.role}
          onMessage={onMessage}
          onCall={onCall}
        />
      </Container>
    </Container>
    <Container className="flex items-center gap-2 px-4 py-3">
      <Container as="span" className="text-s300">
        <Location size={14} />
      </Container>
      <Text variant="body-xs" tone="primary">
        {property.location}
      </Text>
    </Container>
  </Container>
);

// Shown when the owner/agent keeps the exact address private
// (exactAddressShared: false). On mobile it sits below the floating agent card.
const UndisclosedLocationOverlay = () => (
  <Container className="absolute inset-0 flex flex-col items-center justify-end gap-3 bg-black/35 px-6 pb-4 text-center lg:justify-center lg:pb-0">
    <Container className="flex h-10 w-10 items-center justify-center rounded-xl bg-d300 text-inverted">
      <LockIcon size={20} />
    </Container>
    <Text variant="body-xs" tone="inverted" className="max-w-56">
      House owner/Agent wants the location undisclosed
    </Text>
  </Container>
);

export const PropertyCheckoutCard = ({ className = "" }: { className?: string }) => {
  const router = useRouter();

  return (
    <Container
      className={`relative overflow-hidden rounded-xl bg-p300 p-5 ${className}`}
    >
      <Container className="absolute bottom-0 right-0">
        <PurpleHouseIllus />
      </Container>
      <Text
        variant="body-sm"
        tone="inverted"
        className="relative max-w-[70%] !font-bold"
      >
        Check out various properties in this area
      </Text>
      <Container className="relative mt-4">
        <Button
          shorter
          onClick={() => router.push("/available-properties")}
          rightIcon={<SearchIcon size={12} />}
          className="!gap-1 !px-3 !py-1.5 !text-xs !bg-white !text-primary hover:!bg-s50"
        >
          Search
        </Button>
      </Container>
    </Container>
  );
};
