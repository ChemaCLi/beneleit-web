import './App.css';
import 'antd/dist/antd.css';
import {
  BrowserRouter,
  Switch,
  Route
} from "react-router-dom";
import ExercisesPage from "@/pages/exercises";
import PlansPage from "@/pages/plans";
import NewPlanPage from "@/pages/plans/new";
import PlanDetailsPage from "@/pages/plans/details";
import DietsPage from "@/pages/diets";
import UsersPage from '@/pages/admin/users';
import SettingsPage from '@/pages/admin/settings'

function App() {
  return (
    <BrowserRouter>
      <Switch>
        <Route exact path="/">
          <ExercisesPage />
        </Route>
        <Route exact path="/exercises">
          <ExercisesPage />
        </Route>
        <Route exact path="/plans">
          <PlansPage />
        </Route>
        <Route exact path="/plans/new">
          <NewPlanPage />
        </Route>
        <Route path="/plans/:id">
          <PlanDetailsPage />
        </Route>
        <Route exact path="/diets">
          <DietsPage />
        </Route>
        <Route exact path="/users">
          <UsersPage />
        </Route>
        <Route exact path="/settings">
          <SettingsPage />
        </Route>
      </Switch>
    </BrowserRouter>
  );
}

export default App;
