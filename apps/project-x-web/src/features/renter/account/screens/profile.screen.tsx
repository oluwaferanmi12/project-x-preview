"use client";

import { useState } from "react";
import { Container, GeneralSpacer, Text } from "@repo/ui";
import { useAuthStore } from "@/store/useAuthStore";
import type { DialogType } from "@/features/home-owner/profile/types/profile.types";
import { ActiveBadge } from "@/features/home-owner/profile/components/active-badge";
import { InfoItem } from "@/features/home-owner/profile/components/info-item";
import { InfoSection } from "@/features/home-owner/profile/components/info-section";
import { ProfileDialog } from "@/features/home-owner/profile/components/profile-dialog";
import { ProfileSettings } from "@/features/home-owner/profile/components/profile-settings";
import { ProfileSummary } from "@/features/home-owner/profile/components/profile-summary";

const EMPTY = "-";

/** "+2348012345678" -> "+234 801 234 5678"; other formats pass through. */
const formatPhone = (phone: string) => {
  const match = phone.replace(/\s+/g, "").match(/^\+234(\d{3})(\d{3})(\d{4})$/);
  return match ? `+234 ${match[1]} ${match[2]} ${match[3]}` : phone;
};

/** Renters' profile: the home-owner profile pieces, minus listing details. */
export function RenterProfileScreen() {
  const user = useAuthStore((s) => s.user);
  const [dialog, setDialog] = useState<DialogType | null>(null);

  const firstName = user?.firstName ?? "";
  const lastName = user?.lastName ?? "";
  const email = user?.email ?? "";

  const profileValues = {
    firstName,
    lastName,
    profileName: `${firstName} ${lastName}`.trim(),
    // The edit form has its own +234 picker, so drop the country code.
    phoneNumber: (user?.phoneNumber ?? "")
      .replace(/\s+/g, "")
      .replace(/^(\+?234|0)/, ""),
  };

  return (
    <GeneralSpacer>
      <Container
        as="main"
        className="pb-16 pt-8 text-primary [&_button]:cursor-pointer [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-offset-[3px] [&_button:focus-visible]:outline-p300"
      >
        <Text as="h1" variant="h3" tone="primary" className="mb-6">
          Your Profile
        </Text>
        <Container className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-6">
          <Container className="grid gap-4">
            <ProfileSummary
              firstName={firstName}
              lastName={lastName}
              email={email}
              showStatus={false}
            />
            <InfoSection
              title="Account Information"
              onEdit={() => setDialog("profile")}
            >
              <InfoItem label="First Name">{firstName || EMPTY}</InfoItem>
              <InfoItem label="Last Name">{lastName || EMPTY}</InfoItem>
              <InfoItem label="Email Address">{email || EMPTY}</InfoItem>
              <InfoItem label="Profile Type">
                <Container
                  as="span"
                  className="inline-flex rounded-full bg-muted px-2 py-1"
                >
                  <Text as="span" variant="body-xs" tone="primary">
                    House Seeker
                  </Text>
                </Container>
              </InfoItem>
              <InfoItem label="Phone Number">
                {user?.phoneNumber ? formatPhone(user.phoneNumber) : EMPTY}
              </InfoItem>
              {/* The user payload has no creation date yet. */}
              <InfoItem label="Date Created">{EMPTY}</InfoItem>
              <InfoItem label="Account Status">
                <ActiveBadge />
              </InfoItem>
            </InfoSection>
          </Container>
          <ProfileSettings
            onChangePassword={() => setDialog("password")}
            onDeleteProfile={() => setDialog("delete-profile")}
            onDeleteAccount={() => setDialog("delete-account")}
          />
        </Container>
        {dialog && (
          <ProfileDialog
            type={dialog}
            onClose={() => setDialog(null)}
            profileValues={profileValues}
            editFieldOptions={{
              showProfileName: false,
              phoneLabel: "Phone Number",
            }}
          />
        )}
      </Container>
    </GeneralSpacer>
  );
}
