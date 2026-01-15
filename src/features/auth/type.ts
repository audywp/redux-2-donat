export interface IAuthState {
  isLoggedIn: boolean;
  accessToken: string;
}

export interface ILoginBody {
  email: string;
  password: string;
}

export interface ILoginResponse {
  data: {
    token: string;
    user: {
      id: string;
      name: string;
      email: string;
    };
  };
  message: string;
  success: boolean;
}
