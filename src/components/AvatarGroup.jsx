import { getFriendById } from "../data/dummyData";
import { cn } from "../lib/cn";

function Avatar({ friend, size = 32, ring = true, statusColor }) {
  if (!friend) return null;
  return (
    <div
      className={cn(
        "relative flex shrink-0 items-center justify-center rounded-full font-display text-xs font-medium text-ivory",
        ring && "ring-2 ring-ivory"
      )}
      style={{ width: size, height: size, backgroundColor: friend.color }}
      title={friend.name}
    >
      {friend.avatar}
      {statusColor && (
        <span
          className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full ring-2 ring-ivory"
          style={{ backgroundColor: statusColor }}
        />
      )}
    </div>
  );
}

export default function AvatarGroup({ friendIds = [], max = 4, size = 32, statuses, className }) {
  const visible = friendIds.slice(0, max);
  const overflow = friendIds.length - visible.length;

  return (
    <div className={cn("flex items-center", className)}>
      <div className="flex" style={{ marginLeft: 6 }}>
        {visible.map((id) => (
          <div key={id} style={{ marginLeft: -6 }}>
            <Avatar
              friend={getFriendById(id)}
              size={size}
              statusColor={statuses ? (statuses[id] === "confirmed" ? "#718F71" : "#D98FA8") : undefined}
            />
          </div>
        ))}
        {overflow > 0 && (
          <div
            style={{ marginLeft: -6, width: size, height: size }}
            className="flex items-center justify-center rounded-full bg-plum/10 text-xs font-medium text-plum ring-2 ring-ivory"
          >
            +{overflow}
          </div>
        )}
      </div>
    </div>
  );
}
