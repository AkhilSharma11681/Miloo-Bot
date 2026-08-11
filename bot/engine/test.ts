import {
  createConversation,
  processMessage
} from "./conversation";

let conversation = createConversation("test-1");

const userMessages = [
  "hii",
  "hello",
  "badhiya"
];

console.log("\n===== MILOO BOT TEST =====\n");

for (const message of userMessages) {
  console.log("USER:", message);

  conversation = processMessage(
    conversation,
    message
  );

  const lastMessage =
    conversation.messages[
      conversation.messages.length - 1
    ];

  console.log("BOT:", lastMessage.text);
  console.log("STATE:", conversation.state);
  console.log("");
}

console.log("===== TEST COMPLETE =====\n");
