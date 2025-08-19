export type InputPropsType = React.InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
  variant?: "default" | "otp";
  hint?: string;
  labelAction?: React.ReactNode;
};
