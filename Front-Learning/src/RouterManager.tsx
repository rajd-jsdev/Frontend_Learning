import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import Week2 from "./week2/Week2";
import Week34 from "./week34/Week34";
import { store } from "./store";
import { Provider } from "react-redux";
import Week5 from "./week5/Week5";
export default function RouterManager() {
  return (
    <>
      <Provider store={store}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<App />} />
            <Route path="/w2" element={<Week2 />} />
            <Route path="/w34" element={<Week34 />} />
            <Route path="/w5" element={<Week5 />} />
          </Routes>
        </BrowserRouter>
      </Provider>
    </>
  );
}
