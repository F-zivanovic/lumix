import { SiteShell } from '../_views/SiteShell';

export default function SerbianLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell locale="sr">{children}</SiteShell>;
}
