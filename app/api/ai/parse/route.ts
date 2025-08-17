import { parseTasks } from "@/lib/ai"  // correct import
import { supabase } from "@/lib/supabaseClient"
import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  const { input } = await req.json()

  try {
    const tasks = await parseTasks(input)  // use parseTasks here

    const inserts = tasks.map((t: any) => ({
      task: t.task,
      completed: false,
      source: "AI",
      due_date: t.due_date || null,
    }))

    const { data, error } = await supabase.from("todos").insert(inserts)
    if (error) return NextResponse.json({ error: error.message }, { status: 500 })

    return NextResponse.json(data)
  } catch (err) {
    return NextResponse.json({ error: "AI parsing failed" }, { status: 500 })
  }
}
