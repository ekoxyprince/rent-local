import { createBrowserRouter } from "react-router-dom";
import Root from "./src/pages/Root";
import Home from "./src/pages/Home";
import CarRental from "@/pages/CarRental";
import CarDetails from "@/pages/CarDetails";
import YachtRental from "@/pages/YachtRental";
import RetiredCars from "@/pages/RetiredCars";
import RetiredCarDetails from "@/pages/RetiredCarDetails";
import CorporateExoticCarRental from "@/pages/CorporateExoticCarRental";
import EventExoticCarRental from "@/pages/EventExoticCarRental";
import SelfDriveExoticCarRental from "@/pages/SelfDriveExoticCarRental";
import MusicVideoExoticCarRental from "@/pages/MusicVideoExoticCarRental";
import PhotoshootExoticCarRental from "@/pages/PhotoshootExoticCarRental";
import WeddingExoticCarRental from "@/pages/WeddingExoticCarRental";
import Services from "@/pages/Services";
import CheckAvaliability from "@/pages/CheckAvaliability";
import Booking from "@/pages/Booking";
import TremsCondition from "@/pages/TremsCondition";
// import MainFaq from "@/pages/MainFaq";
import Contact from "@/pages/Contact";
import About from "@/pages/About";
import Dates from "@/components/Dates";
import Vehicles from "@/components/Vehicles";
import PersonalInfo from "@/components/PersonalInfo";
import Customer from "@/components/Customer";
import Dashboard from "@/Admin/Dashboard";
import AdminHome from "@/Admin/AdminHome";
import Users from "@/Admin/Users";
import Cars from "@/Admin/Cars";
import Bookings from "@/Admin/Bookings";
import BookingHistory from "@/Admin/BookingHistory";
import Brands from "@/Admin/Brands";
import AddCar from "@/Admin/AddCar";
import EditCar from "@/Admin/EditCar";
import ViewCar from "@/Admin/ViewCar";
import UsersDetails from "@/Admin/UsersDetails";
import AddBrand from "@/Admin/AddBrand";
import EditBrand from "@/Admin/EditBrand";
import SingleBooking from "@/Admin/SingleBooking";
import SingleBookingHistory from "@/Admin/SingleBookingHistory";
import AdminRegister from "@/Admin/AdminRegister";
import AdminLogin from "@/Admin/AdminLogin";
import AdminForgottenPassword from "@/Admin/AdminForgottenPassword";
import Settings from "@/Admin/Settings";
import Payment from "@/Admin/Payment";
import Succesful from "@/pages/Succesful";
import Bronco from "@/pages/Bronco";
import Jeep from "@/pages/Jeep";
import Convertable from "@/pages/Convertable";
import Faq from "@/pages/Faq";
import Blogs from "@/pages/Blogs";
import BlogDetails from "@/components/BlogDetails";
import { blogPosts } from "@/Blog";
import Experience from "@/pages/Experience";
import ExperienceDetails from "@/pages/ExperienceDetails";
import HostWithUs from "@/components/HostWithUs";
import ApplyForm from "@/pages/ApplyForm";
import HostSucces from "@/pages/HostSucces";
import IsAuth from "@/services/IsAuth";
import Applications from "@/Admin/Applications";
import ApplicationDetails from "@/Admin/application-details";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        path: "/",
        element: <Home />,
        index: true,
      },
      {
        path: "/car-rental",
        element: <CarRental />,
      },
      {
        path: "/host-with-us",
        element: <HostWithUs />,
      },
      {
        path: "/host-with-us/apply-host",
        element: <ApplyForm />,
      },
      {
        path: "/host-with-us/success",
        element: <HostSucces />,
      },
      {
        path: "/faq",
        element: <Faq />,
      },
      {
        path: "/blogs",
        element: <Blogs />,
      },
      {
        path: "/experience",
        element: <Experience />,
      },
      {
        path: "/experience/details",
        element: <ExperienceDetails />,
      },
      {
        path: "/blog/:title",
        element: <BlogDetails />,
      },
      {
        path: "/car-rental/bronco",
        element: <Bronco />,
      },
      {
        path: "/car-rental/jeep",
        element: <Jeep />,
      },
      {
        path: "/car-rental/convertable",
        element: <Convertable />,
      },
      {
        path: "/car-rental/booking",
        element: <Booking />,
        children: [
          {
            element: <Dates />,
            index: true,
          },
          {
            path: "/car-rental/booking/vehicles",
            element: <Vehicles />,
          },
          {
            path: "/car-rental/booking/personal-information",
            element: <PersonalInfo />,
          },
          {
            path: "/car-rental/booking/checkout",
            element: <Customer />,
          },
        ],
      },
      {
        path: "/car-rental/succesful",
        element: <Succesful />,
      },
      {
        path: "/car-rental/car-details",
        element: <CarDetails />,
      },
      {
        path: "/yacht-rental",
        element: <YachtRental />,
      },
      {
        path: "/check-avaliability",
        element: <CheckAvaliability />,
      },
      {
        path: "/termsandcondition",
        element: <TremsCondition />,
      },

      {
        path: "/retired-cars",
        element: <RetiredCars />,
      },
      // {
      //   path: "/faq",
      //   element: <MainFaq />,
      // },

      {
        path: "/retired-cars/retired-car-details",
        element: <RetiredCarDetails />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/services",
        element: <Services />,
      },
      {
        path: "/services/corporate-car-rental",
        element: <CorporateExoticCarRental />,
      },
      {
        path: "/services/event-car-rental",
        element: <EventExoticCarRental />,
      },
      {
        path: "/services/self-drive-car-rental",
        element: <SelfDriveExoticCarRental />,
      },
      {
        path: "/services/music-video-car-rental",
        element: <MusicVideoExoticCarRental />,
      },
      {
        path: "/services/photoshoot-car-rental",
        element: <PhotoshootExoticCarRental />,
      },
      {
        path: "/services/wedding-car-rental",
        element: <WeddingExoticCarRental />,
      },
    ],
  },
  {
    // path: '/dashboard',
    element: (
      <IsAuth>
        <Dashboard />
      </IsAuth>
    ),
    children: [
      {
        path: "/dashboard/admin-home",
        element: <AdminHome />,
        index: true,
      },
      {
        path: "/dashboard/users",
        element: <Users />,
      },

      {
        path: "/dashboard/users/user-details",
        element: <UsersDetails />,
      },
      {
        path: "/dashboard/cars",
        element: <Cars />,
      },
      {
        path: "/dashboard/cars/add-cars",
        element: <AddCar />,
      },
      {
        path: "/dashboard/cars/edit-car",
        element: <EditCar />,
      },
      {
        path: "/dashboard/cars/view-car",
        element: <ViewCar />,
      },
      {
        path: "/dashboard/bookings",
        element: <Bookings />,
      },
      {
        path: "/dashboard/bookings/details",
        element: <SingleBooking />,
      },
      {
        path: "/dashboard/booking-history",
        element: <BookingHistory />,
      },
      {
        path: "/dashboard/booking-history/history",
        element: <SingleBookingHistory />,
      },
      {
        path: "/dashboard/brands",
        element: <Brands />,
      },
      {
        path: "/dashboard/brands/add-brands",
        element: <AddBrand />,
      },
      {
        path: "/dashboard/brands/edit-brands",
        element: <EditBrand />,
      },
      {
        path: "/dashboard/settings",
        element: <Settings />,
      },
      {
        path: "/dashboard/payment",
        element: <Payment />,
      },
      {
        path: "/dashboard/applications",
        element: <Applications />,
      },
      {
        path: "/dashboard/applications/details",
        element: <ApplicationDetails />,
      },
    ],
  },
  {
    path: "/admin-register",
    element: <AdminRegister />,
  },
  {
    path: "/admin-login",
    element: <AdminLogin />,
  },
  {
    path: "/admin-forgotten-password",
    element: <AdminForgottenPassword />,
  },
]);
export default router;
