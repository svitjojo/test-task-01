import { ThemeBadge } from "./ThemeBadge";

type Props = { themeName: string };

export function UrbanStoreHeader({ themeName }: Props) {
  return (
    <header className="bg-bg text-themed-text">
      <div className="store-header-inner">
        <h1 className="text-[60px] leading-none font-bold font-heading tracking-tighter text-themed-text">
          URBAN <br /> ESSENTIALS
        </h1>
        <ThemeBadge themeName={themeName} />
      </div>
    </header>
  );
}
