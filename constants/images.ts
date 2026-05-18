import { ImageSourcePropType } from "react-native";

import earth from "@/assets/images/earth.png";
import mascotAuth from "@/assets/images/mascot-auth.png";
import mascotWelcome from "@/assets/images/mascot-welcome.png";
import mascotLogo from "@/assets/images/moscot-logo.png";
import palace from "@/assets/images/palace.png";
import streakFire from "@/assets/images/streak-fire.png";
import treasure from "@/assets/images/treasure.png";

const videoTutorAvatar: ImageSourcePropType = {
  uri: "https://picsum.photos/seed/lingua-video-tutor/240/240",
};

const lessonBackdropByOrder: Record<number, ImageSourcePropType> = {
  1: mascotWelcome,
  2: earth,
  3: {
    uri: "https://picsum.photos/seed/lingua-cafe-lesson/1200/720",
  },
  4: {
    uri: "https://picsum.photos/seed/lingua-travel-lesson/1200/720",
  },
  5: treasure,
  6: {
    uri: "https://picsum.photos/seed/lingua-family-lesson/1200/720",
  },
};

const lessonBadgeByOrder: Record<number, ImageSourcePropType> = {
  1: mascotWelcome,
  2: earth,
  3: palace,
  4: mascotAuth,
  5: treasure,
  6: mascotLogo,
};

export function getLessonBackdrop(order: number) {
  return lessonBackdropByOrder[order] ?? mascotWelcome;
}

export function getLessonBadge(order: number) {
  return lessonBadgeByOrder[order] ?? mascotWelcome;
}

export const images = {
  earth,
  mascotAuth,
  mascotLogo,
  mascotWelcome,
  palace,
  streakFire,
  treasure,
  videoTutorAvatar,
};
