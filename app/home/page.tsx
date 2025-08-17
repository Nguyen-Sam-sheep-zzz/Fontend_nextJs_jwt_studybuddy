"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function HomePage() {
  const [keyword, setKeyword] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [searched, setSearched] = useState(false);

  const getOccupationDisplay = (status: string) => {
  switch (status) {
    case "COLLEGE":
      return "Sinh viên";
    case "WORKING":
      return "Đi làm";
    case "HIGH_SCHOOL":
      return "Học sinh";
    default:
      return "Khác";
  }
};

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);

    try {
      const res = await fetch(
        `http://localhost:8080/api/public/search?keyword=${encodeURIComponent(
          keyword
        )}&page=0`
      );
      if (res.ok) {
        const data = await res.json();
        setResults(data.content || []);
      } else {
        setResults([]);
      }
    } catch (err) {
      console.error("Search error:", err);
      setResults([]);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-gray-800">
      <Header />

      <main className="flex-grow pt-[72px] flex flex-col items-center px-4 mb-12">
        <div className="w-full max-w-5xl text-center space-y-10">
          {/* Điều kiện hiển thị thông báo */}
          {!searched && (
            <h2 className="text-2xl font-semibold text-gray-700 mb-6">
              Bạn chưa có bạn học? Tìm kiếm ngay!
            </h2>
          )}

          {searched && results.length === 0 && (
            <h2 className="text-2xl font-semibold text-gray-700 mb-6">
              Hiện tại chưa tìm thấy bạn học nào phù hợp, vui lòng thử lại sau!
            </h2>
          )}

          {/* Hiển thị danh sách user nếu có */}
          {results.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6">
              {results.map((friend: any, idx: number) => (
                <div
                  key={idx}
                  className="bg-white border border-gray-300 shadow rounded-lg p-4 flex flex-col items-center text-center
                             cursor-pointer transition duration-200 ease-in-out transform hover:bg-gray-100 hover:shadow-lg hover:scale-105"
                >
                  <img
                    src={
                      friend.avatar && friend.avatar !== ""
                        ? friend.avatar
                        : "/images/users/image.png"
                    }
                    alt="avatar"
                    className="w-24 h-24 rounded-full object-cover mb-3"
                  />
                  <h3 className="text-gray-800 font-semibold">{friend.fullName}</h3>
                  <p className="text-sm text-gray-500">
                     {getOccupationDisplay(friend.occupationStatus)}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Thanh tìm kiếm luôn nằm dưới danh sách */}
          <div className="w-full flex justify-center mt-10">
            <form
              onSubmit={handleSearch}
              className="flex items-center w-full max-w-xl border border-gray-300 rounded-full px-6 py-3 shadow-sm"
            >
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Nhập tên môn học hoặc ngành học của bạn"
                className="w-full outline-none font-medium placeholder-gray-500 text-base"
                required
              />
              <button type="submit">
                <i className="fas fa-search text-gray-500 text-xl"></i>
              </button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
