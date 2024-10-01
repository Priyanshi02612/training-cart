import { createContext, useEffect, useState } from 'react';
import { getCurrentUser } from '../services/user.service';

export const UserContext = createContext();

const UserProvider = ({ children }) => {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem('user')) || {}
  );
  const [gettingUser, setGettingUser] = useState(false);
  const userId = localStorage.getItem('userId');

  useEffect(() => {
    const handleGetCurrentUser = async () => {
      if (!userId) return;

      try {
        setGettingUser(true);
        const response = await getCurrentUser(userId);
        setUser(response.data);
        localStorage.setItem('user', JSON.stringify(response.data));
      } catch (error) {
        console.log(error);
      } finally {
        setGettingUser(false);
      }
    };

    handleGetCurrentUser();
  }, [userId]);

  return (
    <UserContext.Provider value={{ user, setUser, userId, gettingUser }}>
      {children}
    </UserContext.Provider>
  );
};

export default UserProvider;
