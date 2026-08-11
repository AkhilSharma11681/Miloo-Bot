"use client";

import { useState } from "react";

import type { Conversation } from "../bot/config/types";

interface ChatMessage {
  from: "bot" | "user";
  text: string;
}

export default function Home() {
  const [conversation, setConversation] =
    useState<Conversation | null>(null);

  const [messages, setMessages] = useState<
    ChatMessage[]
  >([]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  function startNewChat() {
    setConversation(null);
    setMessages([]);
    setInput("");

    fetch("/api/bot", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        start: true
      })
    })
      .then((response) => response.json())
      .then((data) => {
        setConversation(data.conversation);

        setMessages([
          {
            from: "bot",
            text: "hlo"
          }
        ]);
      });
  }

  async function sendMessage() {
    const text = input.trim();

    if (!text || loading) {
      return;
    }

    setMessages((previous) => [
      ...previous,
      {
        from: "user",
        text
      }
    ]);

    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/bot", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          userText: text,
          conversation
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Request failed"
        );
      }

      setConversation(data.conversation);

      if (data.reply) {
        setMessages((previous) => [
          ...previous,
          {
            from: "bot",
            text: data.reply
          }
        ]);
      }
    } catch {
      setMessages((previous) => [
        ...previous,
        {
          from: "bot",
          text: "Something went wrong 😕"
        }
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-neutral-950 text-white">
      <div className="mx-auto flex min-h-screen max-w-2xl flex-col">

        <header className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div>
            <h1 className="text-xl font-bold">
              Miloo Bot
            </h1>

            <p className="text-sm text-neutral-500">
              Conversation Simulator
            </p>
          </div>

          <button
            onClick={startNewChat}
            className="rounded-lg border border-white/10 px-3 py-2 text-sm hover:bg-white/5"
          >
            New Chat
          </button>
        </header>

        <section className="flex-1 overflow-y-auto px-5 py-6">
          {messages.length === 0 ? (
            <div className="flex min-h-[60vh] items-center justify-center">
              <div className="text-center">
                <div className="mb-3 text-4xl">
                  🤖
                </div>

                <h2 className="text-lg font-semibold">
                  Miloo Bot
                </h2>

                <p className="mt-2 text-sm text-neutral-500">
                  New Chat dabao to conversation start hogi.
                </p>

                <button
                  onClick={startNewChat}
                  className="mt-5 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black"
                >
                  Start Chat
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex ${
                    message.from === "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                      message.from === "user"
                        ? "bg-white text-black"
                        : "bg-neutral-800 text-white"
                    }`}
                  >
                    {message.text}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex justify-start">
                  <div className="rounded-2xl bg-neutral-800 px-4 py-3 text-sm text-neutral-500">
                    typing...
                  </div>
                </div>
              )}
            </div>
          )}
        </section>

        <div className="border-t border-white/10 p-4">
          <div className="flex gap-2">
            <input
              value={input}
              onChange={(event) =>
                setInput(event.target.value)
              }
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  sendMessage();
                }
              }}
              disabled={
                loading || !conversation
              }
              placeholder={
                conversation
                  ? "Type a reply..."
                  : "Start a new chat..."
              }
              className="flex-1 rounded-xl border border-white/10 bg-neutral-900 px-4 py-3 text-sm outline-none placeholder:text-neutral-600 disabled:opacity-40"
            />

            <button
              onClick={sendMessage}
              disabled={
                loading ||
                !input.trim() ||
                !conversation
              }
              className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black disabled:opacity-40"
            >
              Send
            </button>
          </div>

          {conversation && (
            <div className="mt-2 text-center text-xs text-neutral-600">
              State: {conversation.state}
            </div>
          )}
        </div>

      </div>
    </main>
  );
}
