import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "./components/layout/AppLayout";
import { HomePage } from "./pages/HomePage";
import { CharacterPage } from "./pages/CharacterPage";
import { RoomPage } from "./pages/RoomPage";
import { WidgetsPage } from "./pages/WidgetsPage";
import { DiaryPage } from "./pages/DiaryPage";
import { CollectionPage } from "./pages/CollectionPage";
import { SettingsPage } from "./pages/SettingsPage";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<HomePage />} />
          <Route path="character" element={<CharacterPage />} />
          <Route path="room" element={<RoomPage />} />
          <Route path="widgets" element={<WidgetsPage />} />
          <Route path="diary" element={<DiaryPage />} />
          <Route path="collection" element={<CollectionPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
