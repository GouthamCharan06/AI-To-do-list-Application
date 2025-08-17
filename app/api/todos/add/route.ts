import { NextRequest, NextResponse } from "next/server"
import { supabase } from "@/lib/supabaseClient"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    console.log("Received body:", body)

    const task = body.task?.trim()
    const due_date = body.due_date || null

    // Validate required field
    if (!task) {
      return NextResponse.json({ error: "Task is required" }, { status: 400 })
    }

    const { data, error } = await supabase.from("todos").insert([
      {
        task,
        completed: false,
        source: "manual",
        due_date,
      },
    ])

    if (error) {
      console.error("Supabase insert error:", error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json(data)
  } catch (err: any) {
    console.error("POST /todos/add failed:", err)
    return NextResponse.json({ error: err.message || "Unknown error" }, { status: 500 })
  }
}
