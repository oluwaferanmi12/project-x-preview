import { Container, GeneralSpacer, Text } from "@repo/ui";
import Link from "next/link";
import { HomePill } from "./home-pill";
import { getImageProps, type StaticImageData } from "next/image";
import RenterImage from "@/assets/images/renter-image.jpg";
import ListerImage from "@/assets/images/property-lister.jpg";
import { NextIcon } from "@repo/icons";
import { figmaGradient, type Rgb } from "@/features/guest/lib/figma-gradient";
import { RENTER_AUTH_ROUTES } from "@/features/renter/auth/renter-auth.constants";

// Each card opens the sign-in for its side of the app.
const RENTER_LOGIN_ROUTE = RENTER_AUTH_ROUTES.login;
const LISTER_LOGIN_ROUTE = "/login";

// The source photos are 9–13 MB, so a raw url() would ship them as-is. This
// goes through the same optimizer as <Image> and hands the result to CSS.
// 900 wide is the cover-scaled width at the 590px card height; the 2x entry
// covers retina screens.
const toBackgroundImage = (image: StaticImageData) => {
  const { props } = getImageProps({
    alt: "",
    src: image,
    width: 900,
    height: 590,
  });
  const imageSet = (props.srcSet ?? "")
    .split(", ")
    .map((entry) => {
      const [url, density] = entry.split(" ");
      return `url("${url}") ${density}`;
    })
    .join(", ");
  return `image-set(${imageSet})`;
};

const DARK: Rgb = [18, 18, 18]; // #121212

// Design gradients: #121212 at the bottom fading to a tint at 0% opacity.
const RENTER_GRADIENT = figmaGradient({
  angle: 0,
  from: DARK,
  to: [221, 115, 115], // #DD7373
});
const LISTER_GRADIENT = figmaGradient({
  angle: 0,
  from: DARK,
  to: [59, 53, 97], // #3B3561
});

type HowItWorksCardProps = {
  image: StaticImageData;
  gradient: string;
  label: string;
  heading: string;
  description: string;
  /** Background class for the top-left label tab, e.g. "bg-s300". */
  tabClassName: string;
  /** Background class for the tilted bottom-right corner, e.g. "bg-s500". */
  cornerClassName: string;
  /** Where the whole card links to. */
  href: string;
};

// The photo is decorative; the card's text carries the content.
const HowItWorksCard = ({
  image,
  gradient,
  label,
  heading,
  description,
  tabClassName,
  cornerClassName,
  href,
}: HowItWorksCardProps) => (
  <Link
    href={href}
    className="group flex w-full min-w-0 flex-1 rounded-4xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-p300"
  >
    <Container
      className="relative lg:min-h-147.5 min-h-126.25 min-w-0 flex-1 flex items-center justify-center rounded-4xl bg-cover bg-center overflow-hidden bg-no-repeat"
      style={{ backgroundImage: toBackgroundImage(image) }}
    >
      <Container
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{ background: gradient }}
      />
      <Container
        className={`${tabClassName} rounded-br-4xl absolute top-0 left-0 lg:px-12  lg:py-6 px-6 py-4`}
      >
        <Text variant="h3" tone="inverted">
          {label}
        </Text>
      </Container>
      {/* Tilted corner: a rounded block rotated 8° about its top-left corner,
          oversized so the card's overflow-hidden clips it to the corner. */}
      <Container
        aria-hidden="true"
        className={`${cornerClassName} rounded-tl-4xl absolute top-[calc(100%-94px)] left-[calc(100%-133px)] h-36 w-52 origin-top-left rotate-8`}
      />
      <Container className="bg-muted px-3.5 py-1.5 rounded-lg absolute bottom-6 right-12 transition-transform group-hover:translate-x-1">
        <NextIcon className="text-primary" />
      </Container>
      <Container className="z-10 lg:mx-12 mx-6 flex flex-col gap-2">
        <Text variant="h1" tone="inverted">
          {heading}
        </Text>
        <Text tone="inverted" variant="bodyRegular">
          {description}
        </Text>
      </Container>
    </Container>
  </Link>
);

export const HowItWorks = ({ noPadding }: { noPadding?: boolean }) => {
  return (
    <GeneralSpacer>
      <Container
        className={`${!noPadding && "lg:py-28"}  pb-20 flex flex-col items-center`}
      >
        <HomePill text="How it works" />
        <Container className="mt-4 lg:mb-32 mb-12 lg:w-1/2 w-full text-center">
          <Text variant="h1">
            Easier solution to getting a{" "}
            <Text as="span" variant="h1" className="text-s300">
              home
            </Text>{" "}
            or getting the right occupant for your{" "}
            <Text variant="h1" className="text-p200" as="span">
              property
            </Text>
          </Text>
        </Container>
        <Container className="flex w-full lg:flex-row flex-col items-center gap-6">
          <HowItWorksCard
            image={RenterImage}
            gradient={RENTER_GRADIENT}
            label="Renter"
            heading="Find a home that fits your needs."
            description="Explore properties across Nigeria with the information you need to make better decisions. Compare options, save your favourites and connect directly with owners and agents."
            tabClassName="bg-s300"
            cornerClassName="bg-s500"
            href={RENTER_LOGIN_ROUTE}
          />
          <HowItWorksCard
            image={ListerImage}
            gradient={LISTER_GRADIENT}
            label="Property Lister"
            heading="List your property the right way."
            description="Showcase your property with complete information, reach interested house seekers and build trust through verified information and reviews."
            tabClassName="bg-p300"
            cornerClassName="bg-p500"
            href={LISTER_LOGIN_ROUTE}
          />
        </Container>
      </Container>
    </GeneralSpacer>
  );
};
