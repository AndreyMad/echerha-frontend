import { SignInPage, type AuthResponse } from "@toolpad/core/SignInPage";
import { useNavigate } from "react-router";
import { AppProvider } from "@toolpad/core";
import { useAuthStore } from "@stores";
import { theme } from "@providers";

export const Login = () => {
  const login = useAuthStore(s => s.login);
  const navigate = useNavigate();

  return (
    <AppProvider theme={theme}>
      <SignInPage
        providers={[{ id: "credentials", name: "Credentials" }]}
        signIn={async (_provider, formData): Promise<AuthResponse> => {
          const email = formData.get("email") as string;
          const password = formData.get("password") as string;
          const ok = await login(email, password);

          if (ok) {
            navigate("/");
            return { success: "Login successful!" };
          }

          return { error: "Invalid credentials" };
        }}
      />
    </AppProvider>
  );
};
