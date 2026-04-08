import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import Week2 from "./week2/week2";

export default function RouterManager() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/w2" element={<Week2 />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
