import { Theme } from "@/entities/theme";
import { DarkStoreHeader } from "./DarkStoreHeader";
import { UrbanStoreHeader } from "./UrbanStoreHeader";

type Props = { theme: Theme };

export function StoreHeader({ theme }: Props) {
  if (theme.id === "dark-minimalizm")
    return <DarkStoreHeader themeName={theme.name} />;

  return <UrbanStoreHeader themeName={theme.name} />;
}
