import {
  Conversation,
  Message
} from "../config/types";

import { generateResponse } from "./response-engine";

export function createConversation(
  id: string
): Conversation {
  const firstMessage: Message = {
    text: "hlo",
    from: "bot",
    timestamp: Date.now()
  };

  return {
    id,
    state: "GREETING",
    messages: [firstMessage],
    promotionSent: false
  };
}

export function processMessage(
  conversation: Conversation,
  userText: string
): Conversation {
  const userMessage: Message = {
    text: userText,
    from: "user",
    timestamp: Date.now()
  };

  const result = generateResponse(
    conversation,
    userText
  );

  const botMessage: Message = {
    text: result.text,
    from: "bot",
    timestamp: Date.now()
  };

  return {
    ...conversation,
    state: result.state,
    promotionSent:
      conversation.promotionSent ||
      result.state === "PROMOTION",
    messages: [
      ...conversation.messages,
      userMessage,
      ...(result.text
        ? [botMessage]
        : [])
    ]
  };
}
