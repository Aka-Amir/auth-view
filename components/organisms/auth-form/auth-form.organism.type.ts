export type AuthStep = "phone" | "otp" | "success";

export type AuthFormProps = {
  onSuccess: () => void;
};
