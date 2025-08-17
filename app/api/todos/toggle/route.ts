import { NextRequest, NextResponse } from "next/server"
import { supabase } from "@/lib/supabaseClient"

export async function PATCH(req: NextRequest) {
  const { id, completed } = await req.json()

  const { data, error } = await supabase
    .from("todos")
    .update({ completed })
    .eq("id", id)

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}
