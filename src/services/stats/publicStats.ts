"use server"



const API_URL = process.env.BACKEND_URL;

async function getHeaders() {

  return {
    "Content-Type": "application/json",
  };
}

export const getHomeStats=async()=>{

    try {
    const response = await fetch(`${API_URL}/user/getpublicstats`, {
      method: "GET",
      headers:await getHeaders(),
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Failed to fetch home stats");
    }

    return result;
  } catch (error) {
    console.error("Fetch home status Error:", error);

    return {
      success: false,
      message: "Failed to fetch home stats",
      data: [],
    };
  }

}
