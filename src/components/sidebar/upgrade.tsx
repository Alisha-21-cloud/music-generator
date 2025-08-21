"use client";

import { authClient } from "~/lib/auth-client";
import { Button } from "../ui/button";

export default function Upgrade() {
  const upgrade = async () => {
    await authClient.checkout({
      products: [
        "97f8189b-b430-484b-867d-748771992f31",
        "147e69b1-5bd5-4d98-9ece-bba343d625c6",
        "d2471f05-2af5-4ce4-864d-dfba109c88b6",
      ],
    });
  };
  return (
    <Button
      variant="outline"
      size="sm"
      className="ml-2 cursor-pointer text-orange-400"
      onClick={upgrade}
    >
      Upgrade
    </Button>
  );
}