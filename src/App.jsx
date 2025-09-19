import "./App.css";
import { RouterProvider } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import router from "../Routes";
import { Toaster } from "react-hot-toast";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
const client = new QueryClient();

function App() {
  return (
    <div className="App">
      <AuthProvider>
        <QueryClientProvider client={client}>
          <Toaster position="top-center" />
          <RouterProvider router={router} />
        </QueryClientProvider>
      </AuthProvider>
    </div>
  );
}

export default App;
