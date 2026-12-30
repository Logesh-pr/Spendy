import { useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { salarySchema } from "../../src/schema/salary.schema";

import {
  useGetSalaryQuery,
  useSaveSalaryQuery,
} from "../../src/hooks/useOnboardingQuery";
import Loader from "../../src/components/ui/Loader";
import Error from "../../src/components/ui/Error";

const salaryFields = [
  {
    name: "monthlyTakeHomeSalary",
    label: "Monthly take-home salary",
    placeholder: "e.g. 35000",
    keyboardType: "decimal-pad",
    prefix: "₹",
    helperText: "Enter the amount you receive after deductions.",
    containerClassName: "mb-7",
  },
  {
    name: "usualSalaryDay",
    label: "Which day do you usually receive your salary?",
    placeholder: "e.g. 5",
    keyboardType: "number-pad",
    maxLength: 2,
    suffix: "Day of every month",
    helperText:
      "For example, enter 5 if your salary usually arrives on the 5th.",
    containerClassName: "mb-8",
  },
];

export default function SalaryScreen() {
  const {
    data: onboardingResponse,
    isPending: isLoading,
    isError: isGetSalaryError,
    refetch,
  } = useGetSalaryQuery();

  const {
    mutate: saveSalaryMutate,
    isError: isSaveSalaryError,
    error: saveSalaryError,
    isPending: isSaving,
    reset: resetMutation,
  } = useSaveSalaryQuery();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(salarySchema),
    defaultValues: {
      monthlyTakeHomeSalary: "",
      usualSalaryDay: "",
    },
  });

  useEffect(() => {
    const profile = onboardingResponse?.data?.financialProfile;

    if (profile) {
      reset({
        monthlyTakeHomeSalary:
          profile.monthlyTakeHomeSalary != null
            ? String(profile.monthlyTakeHomeSalary)
            : "",

        usualSalaryDay:
          profile.usualSalaryDay != null ? String(profile.usualSalaryDay) : "",
      });
    }
  }, [onboardingResponse, reset]);

  const onSubmit = (values) => {
    console.log(values);
    saveSalaryMutate(values);
  };

  const apiError =
    saveSalaryError?.message ||
    "Unable to save your salary details. Please try again.";

  if (isLoading) {
    return <Loader message="Loading your details..." />;
  }

  if (isGetSalaryError) {
    return <Error refetch={() => refetch()} />;
  }

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-light_background"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <View className="flex-1 px-6 py-8">
          <View className="mb-10">
            <Text className="text-sm font-dm-medium text-accent">
              STEP 01 OF 03
            </Text>

            <Text className="mt-4 text-3xl text-light_text font-bricolage-extrabold">
              Let's set up your salary
            </Text>

            <Text className="mt-3 text-base  text-light_muted_text font-dm-medium">
              Tell us about your monthly income so we can help you understand
              your finances.
            </Text>
          </View>

          {salaryFields.map((field) => (
            <View key={field.name} className={field.containerClassName}>
              <Text className="mb-2 text-md text-light_text font-dm-bold">
                {field.label}
              </Text>

              <View
                className={`flex-row items-center rounded-2xl border px-4 bg-white ${
                  errors[field.name] ? "border-red-500" : "border-light_border"
                }`}
              >
                {field.prefix && (
                  <Text className="mr-3 text-xl font-semibold text-gray-500">
                    {field.prefix}
                  </Text>
                )}

                <Controller
                  control={control}
                  name={field.name}
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                      className="flex-1 py-4 text-lg font-semibold text-gray-900"
                      placeholder={field.placeholder}
                      placeholderTextColor="#9CA3AF"
                      keyboardType={field.keyboardType}
                      maxLength={field.maxLength}
                      value={value}
                      onChangeText={(text) => {
                        resetMutation();
                        onChange(text);
                      }}
                      onBlur={onBlur}
                    />
                  )}
                />

                {field.suffix && (
                  <Text className="text-sm font-dm-medium text-light_muted_text">
                    {field.suffix}
                  </Text>
                )}
              </View>

              {errors[field.name] && (
                <Text className="mt-2 text-sm text-red-500">
                  {errors[field.name].message}
                </Text>
              )}

              <Text className="mt-2 text-xs font-dm-medium text-light_muted_text">
                {field.helperText}
              </Text>
            </View>
          ))}

          {isSaveSalaryError && (
            <Text className="mb-4 text-sm text-red-500">{apiError}</Text>
          )}

          <View className="mt-auto pt-5">
            <Pressable
              disabled={isSaving}
              onPress={handleSubmit(onSubmit)}
              className={`items-center rounded-full py-5 ${
                isSaving ? "bg-light_text/60" : "bg-light_text"
              }`}
            >
              {isSaving ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text className="text-base font-semibold font-dm-bold text-white">
                  Continue
                </Text>
              )}
            </Pressable>

            <Text className="mt-4 text-center text-xs font-dm-medium text-light_muted_text">
              Your financial information is securely stored.
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
