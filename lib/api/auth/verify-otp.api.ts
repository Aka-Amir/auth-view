import type { MockAuthResponse } from "./@types/mock-auth-response.type";

export function verifyOTP(
  phoneNumber: string,
  otp: string
): Promise<MockAuthResponse> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Demo OTP is 123456
      if (otp === "123456") {
        resolve({ success: true });
      } else {
        resolve({ success: false, error: "کد تأیید اشتباه است" });
      }
    }, 1000);
  });
}
