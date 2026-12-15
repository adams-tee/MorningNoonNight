import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Home from "./pages/Home";
import TopicPage from "./pages/TopicPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/topics/:topic"
          element={<TopicPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}