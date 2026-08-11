import { NextResponse } from "next/server";

import {
  createConversation,
  processMessage
} from "../../../bot/engine/conversation";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (body.start) {
      const conversation = createConversation(
        `conversation-${Date.now()}`
      );

      return NextResponse.json({
        conversation,
        reply: "hlo"
      });
    }

    const userText = String(
      body.userText || ""
    ).trim();

    if (!userText) {
      return NextResponse.json(
        {
          error: "Message is required"
        },
        {
          status: 400
        }
      );
    }

    const conversation =
      processMessage(
        body.conversation ||
          createConversation(
            `conversation-${Date.now()}`
          ),
        userText
      );

    const lastMessage =
      conversation.messages[
        conversation.messages.length - 1
      ];

    return NextResponse.json({
      conversation,
      reply: lastMessage?.text || ""
    });
  } catch {
    return NextResponse.json(
      {
        error: "Something went wrong"
      },
      {
        status: 500
      }
    );
  }
}
