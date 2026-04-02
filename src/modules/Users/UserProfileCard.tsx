import { Card, Avatar, Typography } from "antd";
import { HomeTwoTone, PhoneTwoTone } from "@ant-design/icons";
import defaultUser from "@/assets/profile-image.webp";
import type { User } from "@/types/users";
// import useUserContext from "./useUserContext";

const { Title, Text, Paragraph } = Typography;

interface Props {
  user?: User;
}

const UserProfileCard = ({ user }: Props) => {  
   if (!user) return null;
  return (
    <Card>
      <div style={{ textAlign: "center" }}>
        <Avatar size={80} src={defaultUser} />

        <Title level={4} style={{ marginTop: 10, marginBottom: 4 }}>
          {user?.firstName} {user?.lastName}
        </Title>
        

        <Text type="secondary">{user?.email}</Text>
        <Paragraph style={{ marginTop: 10 }}>
          <PhoneTwoTone />
          {user.phone} <br />
          <HomeTwoTone /> - {user.address?.address}, <br />
          {user.address?.city}, {user.address?.state} -{" "}
          {user.address?.postalCode}
        </Paragraph>
      </div>
    </Card>
  );
};

export default UserProfileCard;
