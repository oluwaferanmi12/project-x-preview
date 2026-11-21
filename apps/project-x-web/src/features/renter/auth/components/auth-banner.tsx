import Image from "next/image";
import { Container, Text } from "@repo/ui";
import AuthBannerImage from "@/assets/images/guest-signup.jpg";
import { AUTH_BANNER_TAGLINE } from "../renter-auth.constants";

export const AuthBanner = () => {
  return (
    <Container className="relative hidden min-h-160 lg:block">
      <Image
        src={AuthBannerImage}
        placeholder="blur"
        alt=""
        fill
        priority
        sizes="50vw"
        className="object-cover"
      />
      <Container className="absolute inset-x-0 top-0 flex justify-end bg-linear-to-b from-black/25 to-transparent p-10 pb-24 xl:p-16 xl:pb-28">
        <Text as="p" variant="h2" tone="inverted" className="max-w-95 text-right">
          {AUTH_BANNER_TAGLINE}
        </Text>
      </Container>
    </Container>
  );
};
