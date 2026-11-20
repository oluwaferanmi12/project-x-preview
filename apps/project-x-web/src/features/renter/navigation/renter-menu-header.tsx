import { Close } from "@repo/icons";
import { Container } from "@repo/ui";
import { ProfileNameWrapper } from "@/features/home-owner/navbar/profile-name-wrapper";
import { RENTER_MENU_BACKGROUND } from "./renter-menu.constants";

type RenterMenuHeaderProps = {
  /** Taller header with a close button, for the mobile drawer. */
  onClose?: () => void;
};

export const RenterMenuHeader = ({ onClose }: RenterMenuHeaderProps) => {
  return (
    <Container
      className={`relative flex w-full flex-col justify-end bg-cover bg-center bg-no-repeat px-4 ${onClose ? "h-30 pb-3.5" : "py-3.5"}`}
      style={{ backgroundImage: `url('${RENTER_MENU_BACKGROUND}')` }}
    >
      {onClose ? (
        <Container
          as="button"
          type="button"
          aria-label="Close menu"
          onClick={onClose}
          className="absolute right-4 top-4 cursor-pointer"
        >
          <Close className="text-inverted" size={16} />
        </Container>
      ) : null}
      <ProfileNameWrapper subtitle={null} />
    </Container>
  );
};
