import {
  Camera, Clapperboard, Clock, Code2, Eye, Gamepad2, GraduationCap, Handshake, Laptop, MapPin, Megaphone, Mic,
  MonitorPlay, PartyPopper, Presentation, Radio, Smartphone, Sparkles, Target, Trophy, Users, Wifi, Wrench,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/lib/content/primitives";

const MAP: Record<IconName, LucideIcon> = {
  trophy: Trophy, clock: Clock, "graduation-cap": GraduationCap, code: Code2, wrench: Wrench,
  presentation: Presentation, "monitor-play": MonitorPlay, "party-popper": PartyPopper, radio: Radio,
  laptop: Laptop, smartphone: Smartphone, camera: Camera, wifi: Wifi, "map-pin": MapPin,
  megaphone: Megaphone, clapperboard: Clapperboard, mic: Mic, gamepad: Gamepad2,
  eye: Eye, target: Target, users: Users, sparkles: Sparkles, handshake: Handshake,
};

export function ContentIcon({ name, className }: { name: IconName; className?: string }) {
  const Icon = MAP[name];
  return <Icon className={className} aria-hidden="true" />;
}
