import { createBrowserRouter } from "react-router";
import Root from "../pages/Root";
import HomePage from "../pages/HomePage";
import BrowsePage from "../pages/BrowsePage";
import MapPage from "../pages/MapPage";
import ListingDetailPage from "../pages/ListingDetailPage";
import RegisterPage from "../pages/RegisterPage";
import SignInPage from "../pages/SignInPage";
import DashboardPage from "../pages/DashboardPage";
import SavedRoomsPage from "../pages/SavedRoomsPage";
import ComparePage from "../pages/ComparePage";
import MessagesPage from "../pages/MessagesPage";
import PostRoomPage from "../pages/PostRoomPage";
import LandlordProfilePage from "../pages/LandlordProfilePage";
import ProfilePage from "../pages/ProfilePage";
import HowItWorksPage from "../pages/HowItWorksPage";
import NotFoundPage from "../pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: HomePage },
      { path: "browse", Component: BrowsePage },
      { path: "map", Component: MapPage },
      { path: "listing/:id", Component: ListingDetailPage },
      { path: "register", Component: RegisterPage },
      { path: "login", Component: SignInPage },
      { path: "dashboard", Component: DashboardPage },
      { path: "saved", Component: SavedRoomsPage },
      { path: "compare", Component: ComparePage },
      { path: "messages", Component: MessagesPage },
      { path: "post", Component: PostRoomPage },
      { path: "landlord/:id", Component: LandlordProfilePage },
      { path: "profile", Component: ProfilePage },
      { path: "how-it-works", Component: HowItWorksPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
]);
