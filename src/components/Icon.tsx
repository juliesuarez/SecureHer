import {
  Banknote, BookOpen, ChartColumn, CircleCheck, ClipboardCheck, Eye, FilePen,
  Fish, FolderOpen, Gift, GraduationCap, HandCoins, Handshake, LifeBuoy, Lock,
  LockKeyhole, MapPin, MessageSquareText, Phone, Plane, Scale, Search, Shield,
  ShieldAlert, Siren, Signal, Smartphone, TriangleAlert, Users,
  type LucideIcon,
} from "lucide-react";

// Named icons used in content files (src/lib/uganda.ts) so content stays plain
// data. Icons are decorative: the text next to them carries the meaning.
export const ICONS = {
  banknote: Banknote,
  book: BookOpen,
  chart: ChartColumn,
  check: CircleCheck,
  checklist: ClipboardCheck,
  eye: Eye,
  report: FilePen,
  fish: Fish,
  folder: FolderOpen,
  gift: Gift,
  graduation: GraduationCap,
  money: HandCoins,
  handshake: Handshake,
  help: LifeBuoy,
  lock: Lock,
  lockKeyhole: LockKeyhole,
  mapPin: MapPin,
  message: MessageSquareText,
  phone: Phone,
  plane: Plane,
  scale: Scale,
  search: Search,
  shield: Shield,
  shieldAlert: ShieldAlert,
  siren: Siren,
  signal: Signal,
  smartphone: Smartphone,
  warning: TriangleAlert,
  users: Users,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof ICONS;

export function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  const Cmp = ICONS[name];
  return <Cmp aria-hidden className={className} strokeWidth={2} />;
}
