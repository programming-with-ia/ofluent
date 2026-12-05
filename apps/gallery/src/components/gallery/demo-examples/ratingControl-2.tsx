import { RatingControl } from "@ofluent/ui/rating-control";
import { SegoeIcon } from "@ofluent/ui/segoe-icon";

export default function Demo() {
  return (
    <div className="flex min-w-0 flex-1 flex-wrap items-center gap-4 px-6 py-7">
      <div className="flex flex-col items-start gap-5">
        <RatingControl
          label="Community rating"
          value={3.5}
          readOnly
          caption="3.5 out of 5 · 312 ratings"
        />
        <RatingControl
          label="Disabled rating"
          defaultValue={3}
          disabled
          caption="Disabled"
        />
        <RatingControl
          label="Heart rating"
          defaultValue={2}
          icon={<SegoeIcon icon="Heart" size={16} />}
          filledIcon={<SegoeIcon icon="HeartFill" size={16} />}
          caption="Custom icons"
        />
        <RatingControl
          label="Ten point rating"
          maxRating={10}
          defaultValue={7}
          caption="Out of 10"
        />
      </div>
    </div>
  );
}
