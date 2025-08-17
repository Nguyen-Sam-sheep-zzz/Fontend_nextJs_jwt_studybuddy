"use client";

type User = {
  idUser: number;
  fullName: string;
  avatar?: string;
  occupationStatusDisplay?: string;
};

export default function UserCard({ user }: { user: User }) {
  return (
    <div
      key={user.idUser}
      className="bg-white border border-gray-300 shadow rounded-lg p-4 flex flex-col items-center text-center
                 cursor-pointer transition duration-200 ease-in-out transform hover:bg-gray-100 hover:shadow-lg hover:scale-105"
    >
      <img
        src={user.avatar && user.avatar !== "" ? user.avatar : "/images/users/defaultAvatarUser.png"}
        alt="avatar"
        className="w-24 h-24 rounded-full object-cover mb-3"
      />
      <p className="text-gray-800 font-semibold">{user.fullName}</p>
      <p className="text-sm text-gray-500">{user.occupationStatusDisplay}</p>
    </div>
  );
}
