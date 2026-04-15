import { PropsWithChildren } from "react";
import { ViewportProvider } from "../../state/viewportStore";
import { UiProvider } from "../../state/uiStore";
import { EntityProvider } from "../../state/entityStore";

export function AppProviders({ children }: PropsWithChildren) {
  return (
    <ViewportProvider>
      <UiProvider>
        <EntityProvider>{children}</EntityProvider>
      </UiProvider>
    </ViewportProvider>
  );
}
