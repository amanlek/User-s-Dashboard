import { Layout, Menu, Typography, Avatar, Space } from "antd";
import {
  UserOutlined,
  FileTextOutlined,
  CheckSquareOutlined,
  MenuOutlined,
} from "@ant-design/icons";
import { Link, useLocation } from "react-router-dom";
import { useState, type ReactNode } from "react";
import useUserContext from "@/modules/Users/hooks/useUserContext";

const { Header, Sider, Content } = Layout;
const { Title, Text } = Typography;

interface Props {
  children: ReactNode;
}

const AppLayout = ({ children }: Props) => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const { user } = useUserContext();
  return (
    <Layout
      style={{
        minHeight: "100vh",
      }}
    >
      {/* SIDEBAR */}
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        width={220}
        style={{
          background: "#001529",
          position: "sticky",
          top: 0,
          height: "100vh",
        }}
      >
        {/* Logo / Title */}
        <div
          style={{
            color: "white",
            padding: "20px 16px",
            fontSize: 18,
            fontWeight: 600,
            borderBottom: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <MenuOutlined />{" "}
          <Text style={{ color: "white", fontSize: 20 }}>My Dashboard</Text>
        </div>

        {/* Menu */}
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          style={{ borderRight: 0 }}
          items={[
            {
              key: "/",
              icon: <UserOutlined />,
              label: <Link to="/">Users</Link>,
            },
            {
              key: "/posts",
              icon: <FileTextOutlined />,
              label: <Link to="/posts">Posts</Link>,
            },
            {
              key: "/todos",
              icon: <CheckSquareOutlined />,
              label: <Link to="/todos">Todos</Link>,
            },
          ]}
        />
      </Sider>

      {/* MAIN */}
      <Layout>
        <Header
          style={{
            background: "#fff",
            padding: "0 20px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #f0f0f0",
          }}
        >
          <Title level={4} style={{ margin: 0 }}>
            Dashboard
          </Title>

          <Space>
            <Text>Welcome, {user ? `${user.firstName}` : "Guest"}</Text>
            <Avatar icon={<UserOutlined />} />
          </Space>
        </Header>

        {/* CONTENT */}
        <Content
          style={{
            margin: 20,
          }}
        >
          <div
            style={{
              padding: 20,
              background: "#fff",
              borderRadius: 12,
              minHeight: "calc(100vh - 120px)",
            }}
          >
            {children}
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default AppLayout;
