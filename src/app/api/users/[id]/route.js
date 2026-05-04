
export async function getUser(id) {
  try {
    if (!id) return null; 

    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      cache: "no-store",
    });

    if (!res.ok) {
      return null; 
    }

    return await res.json();
  } catch (error) {
    console.error("getUser error:", error);
    return null;
  }
}