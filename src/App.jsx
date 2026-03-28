import { Navigate, Route, Routes } from "react-router";
import { DASHBOARD_ROUTES, ROUTES } from "./const";
import { Login } from "./pages/Auth/Login";
import { Dashboard } from "./pages/Dashboard/Dashboard";
import { ClassSchedule } from "./pages/Dashboard/ClassSchedule/ClassSchedule";
import { Curriculum } from "./pages/Dashboard/Curriculum/Curriculum";
import { ElectronicMagazine } from "./pages/Dashboard/ElectronicMagazine/ElectronicMagazine";
import { HomePage } from "./pages/Dashboard/HomePage/HomePage";
import { NotFound } from "./pages/NotFound/NotFound";

function App() {
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            localStorage.getItem("token") ? (
              <Navigate to={ROUTES.DASHBOARD} />
            ) : (
              <Navigate to={ROUTES.LOGIN} />
            )
          }
        />
        <Route path={ROUTES.LOGIN} element={<Login />} />
        <Route path={ROUTES.DASHBOARD} element={<Dashboard />}>
          <Route path={DASHBOARD_ROUTES.HOMEPAGE} element={<HomePage />} />
          <Route
            path={DASHBOARD_ROUTES.CLASSSCHEDULE}
            element={<ClassSchedule />}
          />
          <Route path={DASHBOARD_ROUTES.CURRICULUM} element={<Curriculum />} />
          <Route
            path={DASHBOARD_ROUTES.ELECTRONICMAGAZINE}
            element={<ElectronicMagazine />}
          />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
