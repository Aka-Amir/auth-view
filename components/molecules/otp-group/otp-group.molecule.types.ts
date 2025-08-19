export type OTPGroupPropsType = {
  length?: number;
  onComplete: (code: string) => void;
  onChange?: () => void;
  error?: string;
};
