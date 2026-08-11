import {
  Conversation,
  ConversationState
} from "../config/types";

import { milooCampaign } from "../campaigns/miloo";

export function generateResponse(
  conversation: Conversation,
  userText: string
): {
  text: string;
  state: ConversationState;
} {
  const text = userText.trim();

  // Bot has already said "hlo".
  // Whatever the user replies, ask "M?"
  if (conversation.state === "GREETING") {
    return {
      text: "M?",
      state: "SMALL_TALK"
    };
  }

  // After "M?", wait for the user's reply.
  // Whatever they say, send the main promotion.
  if (conversation.state === "SMALL_TALK") {
    return {
      text: milooCampaign.mainMessage,
      state: "PROMOTION"
    };
  }

  // After promotion, continue naturally.
  if (conversation.state === "PROMOTION") {
    return {
      text: "try karke dekh 😎",
      state: "FOLLOW_UP"
    };
  }

  if (conversation.state === "FOLLOW_UP") {
    return {
      text: "sahi hai 😎",
      state: "ENDED"
    };
  }

  return {
    text: "",
    state: "ENDED"
  };
}
