import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import UserDetails from "./modules/Users/UserDetails";
import PostsList from "./modules/Posts/PostsList";
import TodosList from "./modules/Todos/TodosList";
import UsersList from "./modules/Users/UsersList";
import AppLayout from "./components/AppLayout";
import UserProvider from "./modules/Users/userProvider";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <UserProvider>
        <AppLayout>
          <Routes>
            <Route path="/" element={<UsersList />} />
            <Route path="/users/:id" element={<UserDetails />} />
            <Route path="/posts" element={<PostsList />} />
            <Route path="/todos" element={<TodosList />} />
          </Routes>
        </AppLayout>
      </UserProvider>
    </QueryClientProvider>
  );
}

export default App;
