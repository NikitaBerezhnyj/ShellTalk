import axios from "axios";

const API_URL = "http://localhost:5000/api";

interface LoginResponse {
  success: boolean;
  token?: string;
  message?: string;
}

interface RegisterResponse {
  success: boolean;
  message?: string;
  token?: string;
}

interface UserInformationResponse {
  username: string;
  email: string;
}

interface ServerResponse {
  message: string;
  token: string;
}

export const loginUser = async (email: string, password: string): Promise<LoginResponse> => {
  const requestData = {
    email,
    password
  };

  try {
    const response = await axios.post<ServerResponse>(`${API_URL}/login`, requestData, {
      headers: {
        "Content-Type": "application/json"
      }
    });

    if (response.data.token) {
      return { success: true, token: response.data.token, message: response.data.message };
    }

    return { success: false, message: "Не вдалося отримати токен" };
  } catch (error: any) {
    if (error.response) {
      return {
        success: false,
        message: error.response.data.message || "Помилка при виконанні запиту"
      };
    }
    if (error.request) {
      return {
        success: false,
        message: "Сервер не відповідає. Спробуйте пізніше."
      };
    }
    return {
      success: false,
      message: `Не вдалося виконати вхід: ${error.message}`
    };
  }
};

export const registerUser = async (
  username: string,
  email: string,
  password: string
): Promise<RegisterResponse> => {
  const requestData = {
    username,
    email,
    password
  };

  try {
    const response = await axios.post<RegisterResponse>(`${API_URL}/register`, requestData, {
      headers: {
        "Content-Type": "application/json"
      }
    });

    if (response.data.success) {
      return { success: true, message: response.data.message, token: response.data.token };
    }

    return {
      success: false,
      message: response.data.message || "Не вдалося зареєструвати користувача"
    };
  } catch (error: any) {
    if (error.response) {
      return {
        success: false,
        message: error.response.data.message || "Помилка при виконанні запиту"
      };
    }
    if (error.request) {
      return {
        success: false,
        message: "Сервер не відповідає. Спробуйте пізніше."
      };
    }
    return {
      success: false,
      message: `Не вдалося зареєструвати користувача: ${error.message}`
    };
  }
};

export const getUserByUsername = async (username: string): Promise<UserInformationResponse> => {
  try {
    const response = await axios.get<UserInformationResponse>(`${API_URL}/user/${username}`);

    if (response.data) {
      const { username, email } = response.data;
      return { username, email };
    }

    return {
      username: "",
      email: ""
    };
  } catch (error: any) {
    if (error.response) {
      console.error("Error response:", error.response);
      return {
        username: "",
        email: ""
      };
    }
    if (error.request) {
      console.error("Error request:", error.request);
      return {
        username: "",
        email: ""
      };
    }
    console.error("Error message:", error.message);
    return {
      username: "",
      email: ""
    };
  }
};
