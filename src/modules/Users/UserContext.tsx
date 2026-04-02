import { createContext } from "react";
import type { User } from "@/types/users";

export interface UserContextType {
  user: User | null;
  setUser: (user: User | null) => void;
}

// Create context
export const UserContext = createContext<UserContextType | null>(null);

