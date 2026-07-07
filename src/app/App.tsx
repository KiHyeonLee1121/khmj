import { useEffect, useState } from "react";
import { getTheme } from "../data/themes";
import { useCurrentUser } from "../hooks/useCurrentUser";
import { useTheme } from "../hooks/useTheme";
import { readSession, writeSession } from "../services/localStorageService";
import type { AppRoute } from "./router";
import { AcceptWaitingPage } from "../pages/AcceptWaitingPage";
import { CalendarPage } from "../pages/CalendarPage";
import { ChatPage } from "../pages/ChatPage";
import { GoalsPage } from "../pages/GoalsPage";
import { IdentityCheckPage } from "../pages/IdentityCheckPage";
import { MainDashboardPage } from "../pages/MainDashboardPage";
import { PhotoArchivePage } from "../pages/PhotoArchivePage";
import { RandomPickerPage } from "../pages/RandomPickerPage";
import { SharedItemsPage } from "../pages/SharedItemsPage";
import { ThemeSettingsPage } from "../pages/ThemeSettingsPage";
import { ThemeVotePage } from "../pages/ThemeVotePage";
import { UserSelectPage } from "../pages/UserSelectPage";

export const App = () => {
  const session = readSession();
  const initialRoute: AppRoute = session.selectedUser
    ? session.initialSetupCompleted
      ? "dashboard"
      : "identity"
    : "userSelect";
  const [route, setRoute] = useState<AppRoute>(initialRoute);
  const { selectedUser, currentUser, setSelectedUser } = useCurrentUser();
  const { theme } = useTheme();

  useEffect(() => {
    writeSession({ currentThemeId: getTheme(theme.id).id });
  }, [theme.id]);

  const goHome = () => setRoute("dashboard");
  const goBack = () => setRoute("dashboard");

  return (
    <main className="app-shell">
      {route === "userSelect" && (
        <UserSelectPage
          onSelect={(userId) => {
            setSelectedUser(userId);
            setRoute("identity");
          }}
        />
      )}
      {route === "identity" && currentUser && (
        <IdentityCheckPage currentUser={currentUser} onAccepted={() => setRoute("acceptWaiting")} onBack={() => setRoute("userSelect")} />
      )}
      {route === "acceptWaiting" && selectedUser && <AcceptWaitingPage selectedUser={selectedUser} onReady={() => setRoute("themeVote")} />}
      {route === "themeVote" && selectedUser && <ThemeVotePage selectedUser={selectedUser} onComplete={() => setRoute("dashboard")} />}
      {route === "dashboard" && selectedUser && <MainDashboardPage selectedUser={selectedUser} onNavigate={setRoute} />}
      {route === "chat" && selectedUser && <ChatPage selectedUser={selectedUser} onBack={goBack} />}
      {route === "sharedItems" && selectedUser && <SharedItemsPage selectedUser={selectedUser} onBack={goBack} />}
      {route === "photos" && <PhotoArchivePage onBack={goHome} />}
      {route === "goals" && <GoalsPage onBack={goHome} />}
      {route === "calendar" && <CalendarPage onBack={goHome} />}
      {route === "random" && <RandomPickerPage onBack={goHome} />}
      {route === "themeSettings" && selectedUser && <ThemeSettingsPage selectedUser={selectedUser} onBack={goHome} />}
    </main>
  );
};
