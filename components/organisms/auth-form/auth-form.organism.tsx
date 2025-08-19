"use client";

import { useState } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import Button from "@/components/atoms/button";
import Input from "@/components/atoms/input";
import FormGroup from "@/components/molecules/form-group";
import OTPGroup from "@/components/molecules/otp-group";

import { sendOTP } from "@/lib/api/auth/send-otp.api";
import { verifyOTP } from "@/lib/api/auth/verify-otp.api";

import phoneFormSchema, {
  type PhoneFormData,
} from "@/lib/schemas/auth/phone-form.schema";

import otpFormSchema, {
  type OTPFormData,
} from "@/lib/schemas/auth/otp-form.schema";
import type { AuthFormProps, AuthStep } from "./auth-form.organism.type";

import styles from "./auth-form.module.scss";
import { LocalStorageKeys } from "@/lib/constants/localstorage-keys.constants";
import { fetchUser } from "@/lib/api/users/fetch-user.api";

export function AuthForm({ onSuccess }: AuthFormProps) {
  const [step, setStep] = useState<AuthStep>("phone");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [loading, setLoading] = useState(false);

  // Phone form
  const phoneForm = useForm<PhoneFormData>({
    resolver: zodResolver(phoneFormSchema),
    defaultValues: {
      phoneNumber: "",
    },
  });

  // OTP form
  const otpForm = useForm<OTPFormData>({
    resolver: zodResolver(otpFormSchema),
    defaultValues: {
      otp: "",
    },
  });

  const handlePhoneSubmit = async (data: PhoneFormData) => {
    if (loading) return;
    setLoading(true);
    try {
      const result = await sendOTP(data.phoneNumber);
      if (!result.success) {
        phoneForm.setError("phoneNumber", {
          message: result.error || "خطا در ارسال کد",
        });
        return;
      }
      setPhoneNumber(data.phoneNumber);
      setStep("otp");
    } catch {
      phoneForm.setError("phoneNumber", {
        message: "خطای شبکه. لطفاً دوباره تلاش کنید.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleOTPSubmit = async (data: OTPFormData) => {
    if (loading) return;
    setLoading(true);
    try {
      const result = await verifyOTP(phoneNumber, data.otp);
      if (!result.success) {
        otpForm.setError("otp", {
          message: result.error || "کد تأیید اشتباه است",
        });
        return;
      }
      const user = await fetchUser();
      window.localStorage.setItem(
        LocalStorageKeys.USER_INFO,
        JSON.stringify(user)
      );
      setStep("success");
      onSuccess();
    } catch {
      otpForm.setError("otp", {
        message: "خطای شبکه. لطفاً دوباره تلاش کنید.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleOTPComplete = (otp: string) => {
    // Clear any previous errors
    otpForm.clearErrors("otp");
    otpForm.setValue("otp", otp);
    handleOTPSubmit({ otp });
  };

  const handleOTPChange = () => {
    // Clear errors when user starts typing
    if (otpForm.formState.errors.otp) {
      otpForm.clearErrors("otp");
    }
  };

  const renderStep = () => {
    switch (step) {
      case "phone":
        return (
          <form
            onSubmit={phoneForm.handleSubmit(handlePhoneSubmit)}
            className={styles.formContent}
          >
            <FormGroup>
              <Input
                label="شماره تلفن"
                type="tel"
                placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                {...phoneForm.register("phoneNumber")}
                error={phoneForm.formState.errors.phoneNumber?.message}
                autoComplete="tel"
                dir="ltr"
              />
            </FormGroup>

            <Button
              type="submit"
              variant="primary"
              size="large"
              loading={loading}
              className={styles.submitButton}
            >
              ارسال کد تأیید
            </Button>
          </form>
        );

      case "otp":
        return (
          <div className={styles.formContent}>
            <div className={styles.otpSection}>
              <p className={styles.otpMessage}>
                کد ۶ رقمی به شماره {phoneNumber} ارسال شد
              </p>
              <OTPGroup
                onComplete={handleOTPComplete}
                onChange={handleOTPChange}
                error={otpForm.formState.errors.otp?.message}
              />
            </div>

            <Button
              variant="secondary"
              size="medium"
              onClick={() => setStep("phone")}
              disabled={loading}
              className={styles.backButton}
            >
              تغییر شماره تلفن
            </Button>

            {loading && (
              <div className={styles.loadingText}>در حال تأیید کد...</div>
            )}
          </div>
        );

      case "success":
        return (
          <div className={styles.successContainer}>
            <div className={styles.successIcon}>✓</div>
            <h2 className={styles.successTitle}>خوش آمدید!</h2>
            <p className={styles.successMessage}>در حال انتقال به داشبورد...</p>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.form}>
        {/* Header */}
        <div className={styles.header}>
          <h1 className={styles.title}>
            {step === "phone"
              ? "ورود با شماره تلفن"
              : step === "otp"
              ? "تأیید شماره تلفن"
              : "خوش آمدید"}
          </h1>
          <p className={styles.subtitle}>
            {step === "phone"
              ? "شماره تلفن خود را وارد کنید"
              : step === "otp"
              ? "کد تأیید ارسال شده را وارد کنید"
              : "ورود با موفقیت انجام شد"}
          </p>
        </div>

        {/* Form Content */}
        {renderStep()}

        {/* Demo Info for Phone Step */}
        {step === "phone" && (
          <div className={styles.demo}>
            <p className={styles.demoTitle}>نمونه شماره تلفن:</p>
            <p className={styles.demoCredentials}>
              شماره تلفن: 09123456789
              <br />
              کد تأیید: 123456
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
