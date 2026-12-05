import { InfoBadge, type InfoBadgeSeverity } from "@ofluent/ui/info-badge";
import { SegoeIcon, type SegoeIconName } from "@ofluent/ui/segoe-icon";

const presets: {
  severity: InfoBadgeSeverity;
  title: string;
  icon: SegoeIconName;
}[] = [
  { severity: "attention", title: "Attention", icon: "FavoriteStarFill" },
  { severity: "informational", title: "Informational", icon: "Info" },
  { severity: "success", title: "Success", icon: "Accept" },
  { severity: "warning", title: "Warning", icon: "Important" },
  { severity: "error", title: "Error", icon: "Cancel" },
];

export default function Demo() {
  return (
    <div className="flex min-w-0 flex-1 flex-wrap items-center gap-4 px-6 py-7">
      <div className="grid w-full grid-cols-2 gap-6 sm:grid-cols-3 xl:grid-cols-5">
        {presets.map(({ severity, title, icon }) => (
          <div key={severity} className="flex flex-col items-start gap-4">
            <span className="text-sm">{title}</span>
            <div className="flex h-4 items-center gap-4">
              <InfoBadge severity={severity} label={`${title} notification`} />
              <InfoBadge
                severity={severity}
                icon={<SegoeIcon icon={icon} size={10} />}
                label={title}
              />
              <InfoBadge
                severity={severity}
                value={10}
                label={`10 ${title.toLowerCase()} notifications`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
