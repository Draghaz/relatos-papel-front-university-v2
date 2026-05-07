import OrderHistory from "../components/user/OrderHistory";
import ProfileCard from "../components/user/ProfileCard";
import useAuth from "../context/useAuth";
import { orders } from "../mocks/orders";

const ProfilePage = () => {
  const { user } = useAuth();

  if (!user) {
    return <p>Inicia sesion para ver tu perfil.</p>;
  }

  return (
    <>
      <ProfileCard user={user} />
      <OrderHistory orders={orders} />
    </>
  );
};

export default ProfilePage;
