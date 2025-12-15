import "./App.css";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import { RestaurantDetailingPage } from "./pages/Service Management/Restaurant/RestaurantDetailingPage";

function App() {
  return (
    <>
      <BrowserRouter>
        {/* <AppRoutes /> */}
        <RestaurantDetailingPage />
      </BrowserRouter>
    </>
  );
}

export default App;
