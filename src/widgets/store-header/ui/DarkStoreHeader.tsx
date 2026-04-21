import { ThemeBadge } from "./ThemeBadge";

type Props = { themeName: string };

export function DarkStoreHeader({ themeName }: Props) {
  return (
    <header className="bg-bg text-themed-text">
      <div className="store-header-inner">
        <h1 className="text-[36px] flex flex-col items-center font-bold font-heading tracking-tight text-themed-text after:content-[''] after:block after:w-[48px]  after:h-[1px] after:bg-[#2E4E3D] after:mt-6">
          NEW ARRIVALS
        </h1>
      </div>
      <ThemeBadge themeName={themeName} />
    </header>
  );
}
