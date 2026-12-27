import React, { useEffect, useRef, useState } from "react";
import { View, Text, Pressable, TextInput } from "react-native";

import { useSignUp } from "@clerk/expo";
import { useRouter } from "expo-router";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { verifyOTP } from "../../src/schema/otp.schema";

const OTP_LENGTH = 6;

const VerifyEmail = () => {
  const { signUp } = useSignUp();
  const router = useRouter();

  const inputRef = useRef(null);

  const verifyInProgress = useRef(false);

  const [loading, setLoading] = useState(false);

  const {
    control,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(verifyOTP),
    mode: "onSubmit",
    reValidateMode: "onChange",
    defaultValues: {
      code: "",
    },
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const handleCodeChange = (value, onChange) => {
    const numericCode = value.replace(/[^0-9]/g, "").slice(0, OTP_LENGTH);

    onChange(numericCode);

    if (errors.code?.type === "server") {
      clearErrors("code");
    }
  };

  const onSubmit = async (values) => {
    if (verifyInProgress.current) return;

    try {
      verifyInProgress.current = true;
      setLoading(true);

      clearErrors("code");

      const emailStatus = signUp.verifications.emailAddress.status;

      if (emailStatus !== "verified") {
        const { error } = await signUp.verifications.verifyEmailCode({
          code: values.code,
        });

        if (error) {
          throw error;
        }
      }

      if (signUp.status === "complete") {
        const { error: finalizeError } = await signUp.finalize();

        if (finalizeError) {
          throw finalizeError;
        }

        router.replace("/");
        return;
      }

      setError("code", {
        type: "server",
        message:
          "Email verified, but account setup is incomplete. Please check the signup requirements.",
      });
    } catch (error) {
      console.log("OTP verification error:", error);

      setError("code", {
        type: "server",
        message:
          error?.errors?.[0]?.longMessage ||
          error?.message ||
          "Verification failed. Please try again.",
      });
    } finally {
      setLoading(false);
      verifyInProgress.current = false;
    }
  };

  return (
    <View className="flex-1 bg-light_background py-8">
      <View className="flex-1 justify-start">
        <Text className="mb-3 text-3xl font-bricolage-extrabold">
          Verify your email
        </Text>

        <Text className="mb-8 text-light_muted_text text-md font-dm-medium">
          Enter the 6-digit verification code sent to your email address.
        </Text>

        <Controller
          control={control}
          name="code"
          render={({ field: { onChange, value, onBlur } }) => (
            <Pressable
              onPress={() => inputRef.current?.focus()}
              className="flex-row justify-between gap-2"
            >
              {Array.from({ length: OTP_LENGTH }).map((_, index) => {
                const digit = value[index] || "";

                const isActive = index === value.length && !loading;

                return (
                  <View
                    key={index}
                    className={`flex-1 h-14 items-center justify-center rounded-xl border ${
                      errors.code
                        ? "border-red-500"
                        : isActive
                          ? "border-black"
                          : "border-light_border"
                    }`}
                  >
                    <Text className="text-2xl font-bold text-black">
                      {digit}
                    </Text>
                  </View>
                );
              })}

              <TextInput
                ref={inputRef}
                value={value}
                onChangeText={(text) => handleCodeChange(text, onChange)}
                onBlur={onBlur}
                keyboardType="number-pad"
                textContentType="oneTimeCode"
                autoComplete="one-time-code"
                maxLength={OTP_LENGTH}
                caretHidden
                editable={!loading}
                autoCorrect={false}
                spellCheck={false}
                selectionColor="transparent"
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  opacity: 0.01,
                }}
              />
            </Pressable>
          )}
        />

        {errors.code && (
          <Text className="mt-3 text-sm text-red-500">
            {errors.code.message}
          </Text>
        )}

        <View className="flex-1">
          <Pressable
            onPress={handleSubmit(onSubmit)}
            disabled={loading}
            className={`mt-8 rounded-xl p-4 ${
              loading ? "bg-gray-500" : "bg-black"
            }`}
          >
            <Text className="text-center font-dm-semibold text-white text-lg">
              {loading ? "Verifying..." : "Verify email"}
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
};

export default VerifyEmail;
