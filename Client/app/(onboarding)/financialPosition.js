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

import { financialPositionSchema } from "../../src/schema/financialPosition.schema";

import {
  useGetFinancialPosition,
  useSaveFinancialPosition,
} from "../../src/hooks/useOnboardingQuery";

import Loader from "../../src/components/ui/Loader";
import Error from "../../src/components/ui/Error";

const financialPositionFields = [
  {
    name: "hasReceivedLatestSalary",
    type: "choice",
    label: "Have you received your latest salary?",
    options: [
      {
        label: "Yes",
        value: true,
      },
      {
        label: "No",
        value: false,
      },
    ],
    containerClassName: "mb-8",
  },
  {
    name: "currentAvailableBalance",
    type: "currency",
    label: "How much money do you currently have available? (Optional)",
    placeholder: "e.g. 12000",
    keyboardType: "decimal-pad",
    prefix: "₹",
    helperText:
      "Include the money you can currently use across your bank accounts and cash.",
    footerText: "You can leave this blank if you don't know the exact amount.",
    containerClassName: "mb-8",
  },
];

export default function FinancialPositionScreen() {
  const {
    data: getFinancialPositionData,
    isPending: isGetFinancialPositionLoading,
    isError: isGetFinancialPositionError,
    refetch,
  } = useGetFinancialPosition();

  const {
    mutate: saveFinancialPositionMutate,
    isError: isSaveFinancialPositionError,
    isPending: isSaveFinancialPositionLoading,
    error: saveFinancialPositionError,
    reset: saveFinancialPositionReset,
  } = useSaveFinancialPosition();

  const {
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(financialPositionSchema),
    defaultValues: {
      hasReceivedLatestSalary: null,
      currentAvailableBalance: "",
    },
  });

  const hasReceivedLatestSalary = watch("hasReceivedLatestSalary");

  const formValues = {
    hasReceivedLatestSalary,
  };

  useEffect(() => {
    const profile = getFinancialPositionData?.financialProfile;

    if (profile) {
      reset({
        hasReceivedLatestSalary: profile.hasReceivedLatestSalary ?? null,

        currentAvailableBalance:
          profile.currentAvailableBalance != null
            ? String(profile.currentAvailableBalance)
            : "",
      });
    }
  }, [getFinancialPositionData, reset]);

  const onSubmit = (values) => {
    console.log("hi", values);
    const payload = {
      hasReceivedLatestSalary: values.hasReceivedLatestSalary,

      currentAvailableBalance:
        values.currentAvailableBalance.trim() === ""
          ? null
          : values.currentAvailableBalance.trim(),
    };
    console.log(payload);
    saveFinancialPositionMutate(payload);
  };

  const apiError =
    saveFinancialPositionError?.message ||
    "Unable to save your financial details. Please try again.";

  if (isGetFinancialPositionLoading) {
    return <Loader message="Loading your details..." />;
  }

  if (isGetFinancialPositionError) {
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
          <View className="mb-9">
            <Text className="text-sm font-semibold text-accent">
              STEP 02 OF 03
            </Text>

            <Text className="mt-4 text-3xl font-bricolage-bold text-light_text">
              Where do you stand financially?
            </Text>

            <Text className="mt-3 text-base leading-6 text-light_muted_text font-dm-medium">
              Let's understand your current financial position so Spendy can
              help you manage your money more accurately.
            </Text>
          </View>

          {financialPositionFields.map((field) => {
            const isVisible = field.visibleWhen
              ? field.visibleWhen(formValues)
              : true;

            if (!isVisible) return null;

            return (
              <View key={field.name} className={field.containerClassName}>
                <Text className="mb-3 text-base font-dm-semibold text-gray-900">
                  {field.label}
                </Text>

                {field.type === "choice" && (
                  <Controller
                    control={control}
                    name={field.name}
                    render={({ field: { value, onChange } }) => (
                      <View className="flex-row gap-3">
                        {field.options.map((option) => {
                          const isSelected = value === option.value;

                          return (
                            <Pressable
                              key={option.label}
                              onPress={() => {
                                saveFinancialPositionReset();
                                onChange(option.value);
                              }}
                              className={`flex-1 flex-row items-center justify-center rounded-2xl border py-4 ${
                                isSelected
                                  ? "bg-accent border-transparent"
                                  : "border-gray-200 bg-gray-50"
                              }`}
                            >
                              <Text
                                className={`font-dm-semibold ${
                                  isSelected ? "text-white" : "text-gray-700"
                                }`}
                              >
                                {option.label}
                              </Text>
                            </Pressable>
                          );
                        })}
                      </View>
                    )}
                  />
                )}

                {field.type === "currency" && (
                  <>
                    {field.helperText && (
                      <Text className="mb-3 text-sm leading-5 text-light_muted_text font-dm-medium">
                        {field.helperText}
                      </Text>
                    )}

                    <View className="flex-row items-center rounded-2xl border border-gray-200 bg-gray-50 px-4">
                      <Text className="mr-3 text-xl font-semibold text-gray-500">
                        {field.prefix}
                      </Text>

                      <Controller
                        control={control}
                        name={field.name}
                        render={({ field: { value, onChange, onBlur } }) => (
                          <TextInput
                            className="flex-1 py-4 text-lg font-semibold text-gray-900"
                            placeholder={field.placeholder}
                            placeholderTextColor="#9CA3AF"
                            keyboardType={field.keyboardType}
                            value={value}
                            onChangeText={(text) => {
                              saveFinancialPositionReset();
                              onChange(text);
                            }}
                            onBlur={onBlur}
                          />
                        )}
                      />
                    </View>

                    {field.footerText && (
                      <Text className="mt-2 text-sm text-gray-400">
                        {field.footerText}
                      </Text>
                    )}
                  </>
                )}

                {errors[field.name] && (
                  <Text className="mt-2 text-sm text-red-500">
                    {errors[field.name].message}
                  </Text>
                )}
              </View>
            );
          })}

          {isSaveFinancialPositionError && (
            <Text className="mb-4 text-sm text-red-500">{apiError}</Text>
          )}

          <View className="mt-auto pt-5">
            <Pressable
              disabled={isSaveFinancialPositionLoading}
              onPress={handleSubmit(onSubmit)}
              className={`items-center rounded-full py-5 ${
                isSaveFinancialPositionLoading
                  ? "bg-light_text/70"
                  : "bg-light_text"
              }`}
            >
              {isSaveFinancialPositionLoading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text className="text-base font-semibold text-white">
                  Continue
                </Text>
              )}
            </Pressable>

            <Text className="mt-4 text-center text-xs text-gray-400">
              Your financial information is securely stored.
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
