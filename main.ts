import { serve } from "https://deno.land/std@0.224.0/http/server.ts";

serve((req) => {
  const url = new URL(req.url);
  const mobile = url.searchParams.get("mobile") ?? "0000000000";

  const data = {
    data: [
      {
        mobile,
        name: "Kamlesh Kumar",
        fname: "Gaya Prasad",
        address: "73 main gali punjab khore delhi Delhi NORTH DELHI Delhi 110081",
        circle: "AIRTEL DELHI",
        id: "440251074060"
      },
      {
        mobile,
        name: "Kamlesh Kumar",
        fname: "Gaya Prasad",
        address: "!73!main gali!punjab khore!delhi!Delhi!NORTH DELHI!Delhi!110081",
        circle: "AIRTEL DELHI",
        id: "440251074060"
      }
    ]
  };

  return new Response(JSON.stringify(data), {
    headers: { "Content-Type": "application/json" }
  });
});
