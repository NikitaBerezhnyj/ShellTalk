import { jwtDecode } from "jwt-decode";

export const getUserIDFromToken = (token: string): string | null => {
  try {
    const decodedToken: { _id: string } = jwtDecode(token);
    return decodedToken._id || null;
  } catch (error) {
    console.error("Invalid JWT Token:", error);
    return null;
  }
};

export const getUserNameFromToken = (token: string): string | null => {
  try {
    const decodedToken: { username: string } = jwtDecode(token);
    return decodedToken.username || null;
  } catch (error) {
    console.error("Invalid JWT Token:", error);
    return null;
  }
};
