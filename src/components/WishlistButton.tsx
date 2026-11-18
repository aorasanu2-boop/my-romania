import { useState, useEffect } from "react";
import { Heart } from "lucide-react";
import { supabase } from "../lib/supabase";
import { useApp } from "../lib/store";

interface Props {
  itemType: string;
  itemId: string;
  className?: string;
}

export function WishlistButton({ itemType, itemId, className = "" }: Props) {
  const { session } = useApp();
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!session) return;
    supabase.from("favorites")
      .select("id")
      .eq("target_type", itemType)
      .eq("target_id", itemId)
      .eq("user_id", session.user.id)
      .maybeSingle()
      .then(({ data }) => setSaved(!!data));
  }, [session, itemType, itemId]);

  const toggle = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!session) return;
    setLoading(true);
    if (saved) {
      await supabase.from("favorites")
        .delete()
        .eq("target_type", itemType)
        .eq("target_id", itemId)
        .eq("user_id", session.user.id);
      setSaved(false);
    } else {
      await supabase.from("favorites").insert({
        target_type: itemType,
        target_id: itemId,
        user_id: session.user.id,
      });
      setSaved(true);
    }
    setLoading(false);
  };

  if (!session) return null;

  return (
    <button
      onClick={toggle}
      disabled={loading}
      aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
      className={`flex items-center justify-center rounded-full transition-all ${saved ? "bg-rose-500 text-white shadow-md" : "bg-white/80 text-slate-600 hover:bg-white hover:text-rose-500 backdrop-blur"} ${className}`}
    >
      <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""} ${loading ? "animate-pulse" : ""}`} />
    </button>
  );
}
