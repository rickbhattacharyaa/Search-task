
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="px-5 py-2.5 rounded-lg bg-blue-600 text-white font-medium text-sm 
        hover:bg-blue-700 active:bg-blue-800 
          focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 
          transition duration-200 ease-in-out shadow-sm">
        <Link href={"/users"}>Go to users</Link>
      </div>
    </div>
  );
}
