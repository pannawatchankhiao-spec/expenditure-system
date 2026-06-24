import { supabase } from "@/lib/supabase";

export default async function Home() {
  const { data: expenses, error } = await supabase
    .from("expenses")
    .select("*");

  return (
    <main className="p-10">
      <h1 className="text-3xl font-bold mb-6">
        ระบบรายรับรายจ่าย
      </h1>

      {error && (
        <p>เกิดข้อผิดพลาด: {error.message}</p>
      )}

      {expenses?.map((item) => (
        <div
          key={item.id}
          className="border p-4 rounded mb-2"
        >
          <p>{item.description}</p>
          <p>{item.amount} บาท</p>
        </div>
      ))}
    </main>
  );
}