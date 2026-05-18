import Constants, { ExecutionEnvironment } from "expo-constants";

type StreamVideoSdk = typeof import("@stream-io/video-react-native-sdk");

let cachedSdk: StreamVideoSdk | null = null;

export function isStreamVideoSupported() {
  return Constants.executionEnvironment !== ExecutionEnvironment.StoreClient;
}

export function getStreamVideoUnavailableMessage() {
  return "Stream audio lessons need a development build because Expo Go does not include the required native modules.";
}

export function getStreamVideoSdk() {
  if (!isStreamVideoSupported()) {
    return null;
  }

  if (!cachedSdk) {
    cachedSdk = require("@stream-io/video-react-native-sdk") as StreamVideoSdk;
  }

  return cachedSdk;
}

export type { StreamVideoSdk };
