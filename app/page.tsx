export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-blue-600">
          สวัสดี บริษัทใหม่ 🚀
        </h1>

        <p className="mt-4 text-gray-600">
          เว็บแรกของฉันด้วย Next.js
        </p>

        <button className="mt-6 px-4 py-2 bg-blue-500 text-white rounded-lg">
          เริ่มต้นใช้งาน
        </button>
      </div>
    </main>
  );
}