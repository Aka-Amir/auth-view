import type { MockAuthResponse } from "./@types/mock-auth-response.type";

export function sendOTP(phoneNumber: string): Promise<MockAuthResponse> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Simple validation - should have at least 11 digits
      if (phoneNumber.replace(/\D/g, "").length >= 11) {
        resolve({ success: true });
      } else {
        resolve({ success: false, error: "شماره تلفن معتبر نیست" });
      }
    }, 1000);
  });
}
