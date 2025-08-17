"use client";

import UserCard from "./UserCard";

type User = {
  idUser: number;
  fullName: string;
  avatar?: string;
  occupationStatusDisplay?: string;
};

export default function UserList({ users }: { users: User[] }) {
  if (!users || users.length === 0) {
    return (
      <p className="text-center text-gray-600 mt-6">
        Hiện tại chưa tìm thấy bạn học nào phù hợp, vui lòng thử lại sau!
      </p>
    );
  }

  return (
    <div className="w-full max-w-screen-xl mx-auto">
      <h2 className="text-xl text-center mb-6 font-semibold text-gray-800">
        Những người bạn tiềm năng
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {users.map((user) => (
          <UserCard key={user.idUser} user={user} />
        ))}
      </div>
    </div>
  );
}
