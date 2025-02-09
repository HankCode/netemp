import { useState } from "react";

interface DiscordEmbedField {
  name: string;
  value: string;
  inline?: boolean;
}

interface DiscordEmbed {
  title?: string;
  description?: string;
  url?: string;
  color?: number;
  fields?: DiscordEmbedField[];
  author?: {
    name: string;
    url?: string;
    icon_url?: string;
  };
  thumbnail?: {
    url: string;
  };
  image?: {
    url: string;
  };
  footer?: {
    text: string;
    icon_url?: string;
  };
  timestamp?: string;
}

interface MessageOptions {
  username?: string;
  avatarUrl?: string;
  embeds?: DiscordEmbed[];
}

interface UseDiscordMessageReturn {
  sendMessage: (message: string, options?: MessageOptions) => Promise<boolean>;
  isLoading: boolean;
  error: string | null;
}

export function useDiscordMessage(): UseDiscordMessageReturn {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const webhookUrl = process.env.NEXT_PUBLIC_DISCORD_WEBHOOK_URL;

  const sendMessage = async (message: string, options: MessageOptions = {}): Promise<boolean> => {
    if (!webhookUrl) {
      console.warn("Discord webhook URL not configured");
      return false;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          content: message,
          username: options.username,
          avatar_url: options.avatarUrl,
          embeds: options.embeds,
        }),
      });

      if (!response.ok) {
        throw new Error(`Discord webhook failed: ${response.statusText}`);
      }

      return true;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error occurred";
      console.error("Error sending Discord message:", errorMessage);
      setError(errorMessage);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    sendMessage,
    isLoading,
    error,
  };
}
