  import { BrowserRouter, Routes, Route } from "react-router-dom";
  import UserPage from "../pages/UserPage";
  // import AccountPage if needed

  function AppRoutes() {
    return (
      <BrowserRouter>
        <Routes>
          <Route path="/users" element={<UserPage />} />
          {/* <Route path="/accounts" element={<AccountPage />} /> */}
        </Routes>
      </BrowserRouter>
    );
  }

  export default AppRoutes;
