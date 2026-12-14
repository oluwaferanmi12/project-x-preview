"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Container, Switch, Text } from "@repo/ui";
import { ProfileNameWrapper } from "./profile-name-wrapper";
import {
  BookmarkIcon,
  ProfileIcon,
  SettingsIcon,
  SubscriptionIcon,
  ThemeToggleIcon,
} from "@repo/icons";
import { useTheme } from "@/context/ThemeContext";
import { ProfileSwitchWrapper } from "./profile-switch-wrapper";
import { LogoutWrapper } from "./logout-wrapper";

export type ProfileDropdownItem = {
  key: string;
  label: string;
  icon?: React.ReactNode;
  danger?: boolean;
  onClick?: () => void;
  rightContent?: React.ReactNode;
  keepOpen?: boolean;
};

type ProfileDropdownProps = {
  children: React.ReactNode;
  /** Menu entries; defaults to the home-owner menu. */
  items?: ProfileDropdownItem[];
  /** Replaces the default purple name header. */
  header?: React.ReactNode;
  /** Where to land after signing out. */
  logoutRedirectTo?: string;
};

export const ProfileDropdown = ({
  children,
  items: customItems,
  header,
  logoutRedirectTo,
}: ProfileDropdownProps) => {
  const router = useRouter();
  const { isDark, toggleTheme } = useTheme();

  const defaultItems: ProfileDropdownItem[] = [
    {
      key: "profile",
      label: "Profile",
      onClick: () => router.push("/profile"),
      icon: <ProfileIcon size={20} className="text-p300" />,
    },
    {
      key: "saved-properties",
      label: "Saved Properties",
      onClick: () => router.push("/saved-properties"),
      icon: <BookmarkIcon size={20} className="text-p300" />,
    },
    {
      key: "subscription",
      label: "Subscription",
      icon: <SubscriptionIcon size={20} className="text-p300" />,
    },
    {
      key: "setting",
      label: "Settings",
      icon: <SettingsIcon size={20} className="text-p300" />,
    },
    {
      key: "dark-mode",
      label: "Dark mode",
      icon: <ThemeToggleIcon size={20} className="text-p300" />,
      onClick: toggleTheme,
      keepOpen: true,
      rightContent: (
        <Container onClick={(e) => e.stopPropagation()}>
          <Switch checked={isDark} onChange={toggleTheme} />
        </Container>
      ),
    },
  ];
  const items = customItems ?? defaultItems;
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  // Close when clicking outside
  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <Container className="relative" ref={ref}>
      {/* Trigger */}
      <Container
        className="flex gap-1 items-center cursor-pointer"
        onClick={() => setOpen((prev) => !prev)}
      >
        {children}
      </Container>

      {/* Dropdown panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute right-0 mt-2 w-60 rounded-3xl pb-4 shadow-lg overflow-hidden z-50 bg-surface"
          >
            {header ?? (
              <Container className="h-21.5 px-4 py-3.5 bg-p200">
                <ProfileNameWrapper />
              </Container>
            )}
            <Container className="flex flex-col gap-4 py-4">
              {items.map((item) => (
                <Container
                  className="flex items-center justify-between px-4"
                  key={item.key}
                >
                  <Container
                    as="button"
                    onClick={() => {
                      item.onClick?.();
                      if (!item.keepOpen) setOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 cursor-pointer text-left transition-colors ${
                      item.danger ? "text-error" : ""
                    }`}
                  >
                    {item.icon && <span className="shrink-0">{item.icon}</span>}
                    <Text variant="action-label" tone="primary">
                      {item.label}
                    </Text>
                  </Container>
                  {item.rightContent && item.rightContent}
                </Container>
              ))}
            </Container>
            <Container className="px-4 py-2.5 border-t mb-3 border-b border-t-line border-b-line">
              <ProfileSwitchWrapper />
            </Container>
            <LogoutWrapper redirectTo={logoutRedirectTo} />
          </motion.div>
        )}
      </AnimatePresence>
    </Container>
  );
};
