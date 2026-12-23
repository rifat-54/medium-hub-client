"use server"



const API_URL = process.env.BACKEND_URL;


export const getHomeStats=async()=>{

    try {
    const response = await fetch(`${API_URL}/user/getpublicstats`, {
      method: "GET",
      headers:{
         "Content-Type": "application/json",
      },
    next:{
        revalidate:60
    }
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Failed to fetch home stats");
    }

    return result;
  } catch (error) {
    console.error("Fetch home stats Error:", error);

    return {
      success: false,
      message: "Failed to fetch home stats",
      data: [],
    };
  }

}
