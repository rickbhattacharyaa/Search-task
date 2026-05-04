import { notFound } from "next/navigation";
import { getUser } from "@/app/api/users/[id]/route";
import Link from "next/link";

export default async function UserDetailsPage({ params }) {
  const { id } = await params;
  const user = await getUser(id);

  if (!user) {
    notFound();
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="border rounded-xl p-6 shadow-sm">
        <h1 className="text-2xl font-bold mb-2">{user.name}</h1>
        <p className="text-gray-600 mb-4">@{user.username}</p>

        <div className="space-y-2 text-sm">
          <p><span className="font-medium">Email:</span> {user.email}</p>
          <p><span className="font-medium">Phone:</span> {user.phone}</p>
          <p><span className="font-medium">Website:</span> {user.website}</p>
        </div>

        <div className="mt-4">
          <h2 className="font-semibold">Address</h2>
          <p className="text-sm text-gray-600">
            {user.address.street}, {user.address.city}
          </p>
        </div>

        <div className="mt-4">
          <h2 className="font-semibold">Company</h2>
          <p className="text-sm text-gray-600">
            {user.company.name}
          </p>
        </div>
      </div>
      <div className="flex justify-center items-center gap-4 mt-2">
        <Link
        href={"/users"}
        className="px-5 py-2.5 rounded-lg bg-blue-600 text-white font-medium text-sm 
        hover:bg-blue-700 active:bg-blue-800 
          focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 
          transition duration-200 ease-in-out shadow-sm">
            Back
        </Link>
      </div>
    </div>
  );
}