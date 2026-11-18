import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const url = new URL(req.url);
    const type = url.searchParams.get("type");

    if (!type) {
      return new Response(
        JSON.stringify({ error: "Missing 'type' parameter" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } },
      );
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );

    let data: Record<string, unknown>[] | null = null;
    let error: { message: string } | null = null;

    switch (type) {
      case "destinations": {
        const r = await supabase.from("destinations").select("*").order("rating", { ascending: false });
        data = r.data; error = r.error;
        break;
      }
      case "destinations-by-category": {
        const category = url.searchParams.get("category");
        if (!category) {
          return new Response(JSON.stringify({ error: "Missing 'category' parameter" }), {
            status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
          });
        }
        const r = await supabase.from("destinations").select("*").eq("category", category).order("rating", { ascending: false });
        data = r.data; error = r.error;
        break;
      }
      case "destination-by-slug": {
        const slug = url.searchParams.get("slug");
        if (!slug) {
          return new Response(JSON.stringify({ error: "Missing 'slug' parameter" }), {
            status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
          });
        }
        const tables = [
          { table: "destinations", kind: "destination" },
          { table: "events", kind: "event" },
          { table: "local_products", kind: "product" },
        ];
        for (const t of tables) {
          const r = await supabase.from(t.table).select("*").eq("slug", slug).maybeSingle();
          if (r.data) {
            data = [{ ...r.data, _kind: t.kind }];
            error = null;
            break;
          }
        }
        if (!data) data = [];
        break;
      }
      case "hotels": {
        const r = await supabase.from("hotels").select("*").order("rating", { ascending: false });
        data = r.data; error = r.error;
        break;
      }
      case "hotels-by-destination": {
        const destId = url.searchParams.get("destination_id");
        if (!destId) {
          return new Response(JSON.stringify({ error: "Missing 'destination_id' parameter" }), {
            status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
          });
        }
        const r = await supabase.from("hotels").select("*").eq("destination_id", destId);
        data = r.data; error = r.error;
        break;
      }
      case "restaurants": {
        const r = await supabase.from("restaurants").select("*").order("rating", { ascending: false });
        data = r.data; error = r.error;
        break;
      }
      case "restaurants-by-destination": {
        const destId = url.searchParams.get("destination_id");
        if (!destId) {
          return new Response(JSON.stringify({ error: "Missing 'destination_id' parameter" }), {
            status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
          });
        }
        const r = await supabase.from("restaurants").select("*").eq("destination_id", destId);
        data = r.data; error = r.error;
        break;
      }
      case "events": {
        const r = await supabase.from("events").select("*").eq("approved", true).order("start_date", { ascending: true });
        data = r.data; error = r.error;
        break;
      }
      case "products": {
        const r = await supabase.from("local_products").select("*").eq("approved", true);
        data = r.data; error = r.error;
        break;
      }
      case "reviews": {
        const destId = url.searchParams.get("destination_id");
        if (!destId) {
          return new Response(JSON.stringify({ error: "Missing 'destination_id' parameter" }), {
            status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
          });
        }
        const r = await supabase.from("reviews").select("*").eq("destination_id", destId).order("created_at", { ascending: false });
        data = r.data; error = r.error;
        break;
      }
      default:
        return new Response(JSON.stringify({ error: `Unknown type: ${type}` }), {
          status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
    }

    if (error) {
      return new Response(JSON.stringify({ error: error.message }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ data: data ?? [] }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err?.message ?? "Internal server error" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
