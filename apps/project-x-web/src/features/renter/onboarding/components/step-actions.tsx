import { ArrowLeft, ArrowRight } from "@repo/icons";
import { Button, Container } from "@repo/ui";

type StepActionsProps = {
  nextLabel: string;
  onNext: () => void;
  onBack?: () => void;
};

export const StepActions = ({ nextLabel, onNext, onBack }: StepActionsProps) => {
  return (
    <Container className="mt-6 flex items-center gap-3">
      {onBack ? (
        <Button
          type="button"
          variant="muted"
          aria-label="Previous question"
          onClick={onBack}
          className="shrink-0 !px-3.5"
        >
          <ArrowLeft size={16} />
        </Button>
      ) : null}
      <Button
        type="button"
        fullWidth
        onClick={onNext}
        rightIcon={<ArrowRight size={14} />}
      >
        {nextLabel}
      </Button>
    </Container>
  );
};
