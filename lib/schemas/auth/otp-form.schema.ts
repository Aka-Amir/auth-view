import z from "zod";

const otpFormSchema = z.object({
  otp: z
    .string()
    .min(6, "کد تأیید باید ۶ رقم باشد")
    .max(6, "کد تأیید باید ۶ رقم باشد")
    .regex(/^\d+$/, "کد تأیید باید فقط شامل عدد باشد"),
});

export type OTPFormData = z.infer<typeof otpFormSchema>;
export default otpFormSchema;
