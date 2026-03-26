import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";

import { formatDistanceToNow } from "date-fns";

type Conversation = {
  id: string;
  user1_id: string;
  user2_id: string;
  last_message: string;
  last_message_time: string;
  unread_by_user1: number;
  unread_by_user2: number;
  other_user_id: string;
  other_user_full_name: string;
};

export default function InboxPage() {
  const { user } = useAuth(); // current logged-in user
  const [conversations, setConversations] = useState<Conversation[] | null>(
    null
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchConversations = async () => {
      setLoading(true);

      // Fetch conversations where user is user1 or user2
      const { data, error } = await supabase.rpc("get_user_conversations", {
        current_user_id: user.id,
      });

      if (error) {
        console.error("Error fetching conversations:", error.message);
      } else {
        setConversations(data);
      }

      setLoading(false);
    };

    fetchConversations();
  }, [user]);

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <Skeleton key={i} className="h-20 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  return (
    <Card className="p-6">
      <h2 className="text-2xl font-bold mb-1">Messages</h2>
      <p className="text-muted-foreground mb-4">
        Communicate with service providers
      </p>

      {conversations?.length === 0 ? (
        <p className="text-muted-foreground text-sm">No conversations yet.</p>
      ) : (
        <div className="space-y-2">
          {conversations?.map((conv) => {
            const isUser1 = conv.user1_id === user.id;
            const unreadCount = isUser1
              ? conv.unread_by_user1
              : conv.unread_by_user2;
            const initials = conv.other_user_full_name
              .split(" ")
              .map((word) => word[0])
              .join("")
              .slice(0, 2)
              .toUpperCase();

            return (
              <Card
                key={conv.id}
                className="flex items-center justify-between px-4 py-3 hover:bg-muted cursor-pointer"
              >
                <div className="flex items-center space-x-4">
                  <Avatar>
                    <AvatarFallback>{initials}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{conv.other_user_full_name}</p>
                    <p className="text-sm text-muted-foreground truncate max-w-xs">
                      {conv.last_message}
                    </p>
                  </div>
                </div>
                <div className="text-right space-y-1">
                  <p className="text-xs text-muted-foreground">
                    {formatDistanceToNow(new Date(conv.last_message_time), {
                      addSuffix: true,
                    })}
                  </p>
                  {unreadCount > 0 && (
                    <div className="ml-auto rounded-full bg-purple-500 text-white text-xs font-medium px-2 py-0.5 w-fit">
                      {unreadCount}
                    </div>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </Card>
  );
}
