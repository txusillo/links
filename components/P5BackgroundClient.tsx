"use client";

import dynamic from "next/dynamic";

const P5Background = dynamic(() => import("./P5Background"), { ssr: false });

export function P5BackgroundClient() {
  return <P5Background />;
}
