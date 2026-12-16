import { RoleProvider } from "./context/RoleContext";
import { AppRouter } from "./routes/AppRouter";

export default function App() {
  return (
    <RoleProvider>
      <AppRouter />
    </RoleProvider>
  );
}
