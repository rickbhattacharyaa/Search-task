import { notFound } from "next/navigation";
import { getUsers } from "../api/users/route";
import Link from "next/link";
import Search from "@/components/search";
async function Userpage({searchParams}) {

 const searchParamsData = await searchParams
 const query =  searchParamsData?.search || "";
 const sort = searchParamsData?.sort || "asc";
 const Users = await getUsers();

 if (!Users || Users.length === 0) {
    notFound()
  }

  const filteredUsers = Users.filter((user) => {
   return user.name.toLowerCase().includes(query.toLowerCase())
  })

   filteredUsers.sort((a,b) =>{
    if(sort === "desc"){
      return b.name.localeCompare(a.name)
    }
    return a.name.localeCompare(b.name)
   })

  if(filteredUsers.length === 0){
    return notFound()
  }

   return (
    <>
   
    <Search />

    <div className="p-6 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
      {filteredUsers.map((user) => (
         <Link key={user.id} href={`/users/${user.id}`}>
        <div
          
          className="border rounded-xl p-4 shadow-sm hover:shadow-md transition"
        >
          <h2 className="text-lg font-semibold">Name : {user.name}</h2>
          <p className="text-sm text-gray-600">Email :  {user.email}</p>
          <p className="text-sm text-gray-500">
            City : {user.address.city}
          </p>
        </div>
        </Link>
      ))}
    </div>
    
    </>
  );
}

export default Userpage