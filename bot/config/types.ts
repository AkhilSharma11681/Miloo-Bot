export type ConversationState =
  | "START"
  | "GREETING"
  | "SMALL_TALK"
  | "ENGAGED"
  | "PROMOTION"
  | "FOLLOW_UP"
  | "ENDED";

export interface Message {
  text: string;
  from: "bot" | "user";
  timestamp: number;
}

export interface Conversation {
  id: string;
  state: ConversationState;
  messages: Message[];
  promotionSent: boolean;
}
