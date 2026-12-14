import axios from "axios";

const API_URL = "http://localhost:5000/api";

interface Message {
  sender_id: string;
  sender_username: string;
  content: string;
}

interface ChatResponse {
  success: boolean;
  data: Message[];
}

interface UserResponseBase {
  success: boolean;
}

interface UserResponseWithCount extends UserResponseBase {
  count: number;
  users?: never;
  status?: never;
}

interface UserResponseWithUsers extends UserResponseBase {
  count: number;
  users: [];
  status?: never;
}

interface UserResponseWithStatus extends UserResponseBase {
  count?: never;
  users?: never;
  status: boolean;
}

type UserResponse =
  | UserResponseBase
  | UserResponseWithCount
  | UserResponseWithUsers
  | UserResponseWithStatus;

export const getChatHistory = async (limit?: number | "all"): Promise<ChatResponse> => {
  try {
    const endpoint = `${API_URL}/messages${limit ? `?limit=${limit}` : ""}`;
    const response = await axios.get<ChatResponse>(endpoint);

    if (!response.data.success) {
      throw new Error("Failed to fetch chat history: Unsuccessful response from server");
    }

    return response.data;
  } catch (error) {
    console.error("Error fetching chat history:", error);
    throw new Error("Failed to fetch chat history");
  }
};

export const getActiveUsers = async (flag?: "all" | string): Promise<UserResponse> => {
  try {
    const endpoint = `${API_URL}/active${flag ? `?flag=${flag}` : ""}`;
    const response = await axios.get<UserResponse>(endpoint);

    if (!response.data.success) {
      throw new Error("Failed to fetch chat history: Unsuccessful response from server");
    }

    return response.data;
  } catch (error) {
    console.error("Error fetching chat history:", error);
    throw new Error("Failed to fetch chat history");
  }
};
