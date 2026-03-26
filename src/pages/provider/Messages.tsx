
import React from "react";
import { ProviderLayout } from "@/components/provider/ProviderLayout";
import InboxPage from "@/pages/messages/InboxPage";

export default function ProviderMessagesPage() {
  return (
    <ProviderLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">Chat Inbox</h1>
        <InboxPage />
      </div>
    </ProviderLayout>
  );
}
