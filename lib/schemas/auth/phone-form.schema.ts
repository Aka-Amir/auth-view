import z from "zod";

const phoneFormSchema = z.object({
  phoneNumber: z
    .string()
    .min(1, "شماره تلفن الزامی است")
    .refine((val) => {
      const cleaned = val.replace(/\D/g, "");
      return cleaned.length >= 11 && cleaned.startsWith("09");
    }, "شماره تلفن باید با ۰۹ شروع شود و ۱۱ رقم باشد"),
});

export type PhoneFormData = z.infer<typeof phoneFormSchema>;
export default phoneFormSchema;
