import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white text-black font-sans border-t border-gray-300">
      <div className="max-w-screen-xl mx-auto px-4 py-8 text-center">
        {/* Menu links */}
        <div className="flex flex-wrap justify-center space-x-6 mb-6 text-sm">
          <Link href="#" className="hover:text-gray-600 hover:underline">Về</Link>
          <Link href="#" className="hover:text-gray-600 hover:underline">Bài viết</Link>
          <Link href="#" className="hover:text-gray-600 hover:underline">Jobs</Link>
          <Link href="#" className="hover:text-gray-600 hover:underline">Báo chí</Link>
          <Link href="#" className="hover:text-gray-600 hover:underline">Tiếp cận</Link>
          <Link href="#" className="hover:text-gray-600 hover:underline">Đối tác</Link>
        </div>

        {/* Social icons */}
        <div className="flex justify-center space-x-6 mb-6 text-black">
          <Link href="#" className="hover:text-gray-600" aria-label="Facebook"><i className="fab fa-facebook-f w-5 h-5"></i></Link>
          <Link href="#" className="hover:text-gray-600" aria-label="Instagram"><i className="fab fa-instagram w-5 h-5"></i></Link>
          <Link href="#" className="hover:text-gray-600" aria-label="Twitter"><i className="fab fa-twitter w-5 h-5"></i></Link>
          <Link href="#" className="hover:text-gray-600" aria-label="GitHub"><i className="fab fa-github w-5 h-5"></i></Link>
          <Link href="#" className="hover:text-gray-600" aria-label="YouTube"><i className="fab fa-youtube w-5 h-5"></i></Link>
        </div>

        {/* Copyright */}
        <p className="text-xs text-gray-500">
          &copy; 2024 Công ty của bạn, Inc. Đã đăng ký Bản quyền.
        </p>
      </div>
    </footer>
  );
}
