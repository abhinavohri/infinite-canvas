import { AppProviders } from "./providers/AppProviders";
import { Shell } from "../components/layout/Shell";

export default function App() {
  return (
    <AppProviders>
      <Shell />
    </AppProviders>
  );
}
