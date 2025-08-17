interface Friend {
  id: number;
  name: string;
  major: string;
}

export default function FriendList({ friends }: { friends: Friend[] }) {
  if (friends.length === 0) {
    return (
      <h2 className="text-2xl font-semibold text-gray-700 mb-6">
        Hiện tại chưa tìm thấy bạn học nào phù hợp, vui lòng thử lại sau!
      </h2>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {friends.map((f) => (
        <div
          key={f.id}
          className="p-4 border rounded-lg shadow hover:shadow-md bg-white"
        >
          <h3 className="font-semibold text-lg">{f.name}</h3>
          <p className="text-gray-600">{f.major}</p>
        </div>
      ))}
    </div>
  );
}
 