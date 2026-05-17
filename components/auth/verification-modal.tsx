import { useEffect, useRef, useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { colors } from "@/theme";

type VerificationModalProps = {
  errorMessage?: string;
  email: string;
  onCodeChange?: (code: string) => void;
  onComplete: (code: string) => Promise<void> | void;
  visible: boolean;
  onClose: () => void;
  pending?: boolean;
};

export function VerificationModal({
  errorMessage,
  email,
  onCodeChange,
  onComplete,
  visible,
  onClose,
  pending,
}: VerificationModalProps) {
  const inputRef = useRef<TextInput>(null);
  const lastSubmittedCodeRef = useRef("");
  const [code, setCode] = useState("");

  useEffect(() => {
    if (!visible) {
      setCode("");
      lastSubmittedCodeRef.current = "";
      return;
    }

    const timeout = setTimeout(() => {
      inputRef.current?.focus();
    }, 150);

    return () => clearTimeout(timeout);
  }, [visible]);

  useEffect(() => {
    if (code.length < 6) {
      lastSubmittedCodeRef.current = "";
      return;
    }

    if (pending || code === lastSubmittedCodeRef.current) {
      return;
    }

    lastSubmittedCodeRef.current = code;
    void onComplete(code);
  }, [code, onComplete, pending]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        style={styles.modalRoot}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <Pressable style={styles.backdrop} onPress={onClose} />
        <View style={styles.card}>
          <Text className="text-center font-poppins-bold text-[24px] leading-[30px] text-text-primary">
            Verify your email
          </Text>
          <Text className="mt-3 text-center font-poppins-regular text-[15px] leading-[24px] text-text-secondary">
            We sent a 6-digit verification code to
          </Text>
          <Text className="mt-1 text-center font-poppins-semibold text-[15px] leading-[24px] text-lingua-deep-purple">
            {email}
          </Text>
          <Text className="mt-1 text-center font-poppins-regular text-[15px] leading-[24px] text-text-secondary">
            Enter it below to continue.
          </Text>

          <Pressable
            onPress={() => inputRef.current?.focus()}
            className="mt-8 flex-row justify-between"
          >
            {Array.from({ length: 6 }).map((_, index) => {
              const digit = code[index] ?? "";
              const active =
                index === code.length || (code.length === 6 && index === 5);

              return (
                <View
                  key={`digit-${index}`}
                  className={[
                    "h-[58px] w-[44px] items-center justify-center rounded-[16px] border bg-white",
                    active ? "border-lingua-deep-purple" : "border-border",
                  ].join(" ")}
                >
                  <Text className="font-poppins-semibold text-[24px] leading-[28px] text-text-primary">
                    {digit}
                  </Text>
                </View>
              );
            })}
          </Pressable>

          {errorMessage ? (
            <Text className="mt-4 text-center font-poppins-regular text-[13px] leading-[20px] text-error">
              {errorMessage}
            </Text>
          ) : null}

          <TextInput
            ref={inputRef}
            value={code}
            onChangeText={(value) => {
              const nextCode = value.replace(/\D/g, "").slice(0, 6);
              setCode(nextCode);
              onCodeChange?.(nextCode);
            }}
            keyboardType="number-pad"
            textContentType="oneTimeCode"
            autoComplete="one-time-code"
            maxLength={6}
            style={styles.hiddenInput}
          />
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalRoot: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(13, 19, 43, 0.24)",
  },
  card: {
    borderRadius: 28,
    backgroundColor: colors.background,
    paddingHorizontal: 24,
    paddingVertical: 28,
    boxShadow: "0 18px 40px rgba(13, 19, 43, 0.12)",
  },
  hiddenInput: {
    position: "absolute",
    opacity: 0,
    width: 1,
    height: 1,
  },
});
