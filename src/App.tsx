/** @format */

import { QueryProvider } from "./config/provider/QueryProvider";
import { RouterProvider } from "react-router-dom";
import { generateRouter } from "./config/router/router";
import { useUserStore } from "./store/userStore";
import { useEffect } from "react";

function App() {
  const { setUser } = useUserStore();

  useEffect(() => {
    setUser({
      user: {
        id: "1",
        fullname: "John Doe",
        phone: "1234567890",
        role: "teacher",
        username: "johndoe",
      },
      success: true,
      token: "",
    });
  }, []);
  const router = generateRouter();
  return (
    <QueryProvider>
      <RouterProvider router={router} />
    </QueryProvider>
  );
}

export default App;
