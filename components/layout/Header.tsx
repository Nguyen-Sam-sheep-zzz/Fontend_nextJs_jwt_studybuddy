"use client";
import { useState } from "react";
import Link from "next/link";

interface User {
  fullName: string;
  avatar?: string;
}

interface HeaderProps {
  isLoggedIn: boolean;
  user?: User;
}

export default function Header({ isLoggedIn, user }: HeaderProps) {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-gray-300 px-4 py-3 shadow-sm bg-white text-black font-sans">
      <div className="container mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <img
            src="/images/layout/OriginalLogoStudyBuddy.png"
            className="-my-3 h-12 w-auto object-contain"
            alt="StudyBuddy Logo"
          />
        </Link>

        {/* Menu */}
        <div className="hidden md:flex justify-center flex-1">
          <ul className="flex space-x-16 text-base font-medium">
            <li><Link href="/home" className="hover:underline">Trang chủ</Link></li>
            <li><Link href="/about" className="hover:underline">About</Link></li>
            <li><Link href="/services" className="hover:underline">Hỏi/Đáp</Link></li>
            <li><Link href="/contact" className="hover:underline">Contact</Link></li>
          </ul>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          {isLoggedIn && user ? (
            <>
              {/* User menu */}
              <div className="relative">
                <button
                  onClick={() => {
                    setShowUserMenu(!showUserMenu);
                    setShowNotifications(false);
                  }}
                  className="flex items-center space-x-2 focus:outline-none"
                >
                  <img
                    src={user.avatar || "/images/users/defaultAvatarUser.png"}
                    className="h-8 w-8 rounded-full"
                    alt="User Avatar"
                  />
                  <span className="hidden md:inline-block text-sm">{user.fullName}</span>
                </button>
                {showUserMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow z-50">
                    <Link href="/profile" className="block px-4 py-2 text-sm hover:bg-gray-100">Trang cá nhân</Link>
                    <Link href="/settings" className="block px-4 py-2 text-sm hover:bg-gray-100">Cài đặt</Link>
                    <button
                      onClick={() => alert("Logout API call here")}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
                    >
                      Đăng xuất
                    </button>
                  </div>
                )}
              </div>

              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={() => {
                    setShowNotifications(!showNotifications);
                    setShowUserMenu(false);
                  }}
                  className="relative focus:outline-none"
                >
                  <i className="fas fa-bell text-xl text-gray-700"></i>
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold px-1.5 rounded-full">
                    0
                  </span>
                </button>
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-64 bg-white border border-gray-200 rounded-md shadow z-50">
                    <div className="p-3 text-sm font-semibold border-b border-gray-100">Thông báo</div>
                    <div className="max-h-64 overflow-y-auto">
                      <div className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer">
                        Bạn có lời mời tham gia nhóm học.
                      </div>
                      <div className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer">
                        Bài viết mới đã được đăng.
                      </div>
                    </div>
                    <Link href="/notifications" className="block text-center text-blue-600 py-2 text-sm hover:underline">
                      Xem tất cả
                    </Link>
                  </div>
                )}
              </div>
            </>
          ) : (
            <Link href="/login" className="text-sm text-blue-600 hover:underline">Đăng nhập</Link>
          )}
        </div>
      </div>
    </nav>
  );
}
