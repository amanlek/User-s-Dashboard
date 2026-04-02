import { useContext } from "react";
import { UserContext } from "@/modules/Users/UserContext";

// Custom hook
const useUserContext = () => {
  const context = useContext(UserContext);

  if (!context) {
    throw new Error("useUserContext must be used within UserProvider");
  }

  return context;
};

export default useUserContext;
