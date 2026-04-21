import { getTheme } from "@/shared/lib/cookies";
import { NotFoundView } from "@/widgets/not-found-view";

export default function NotFound() {
  const theme = getTheme(typeof window !== "undefined" ? document.cookie : "");

  return (
    <div data-theme={theme.id} className="min-h-screen bg-bg">
      <NotFoundView />
    </div>
  );
}
