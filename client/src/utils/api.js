import axios from "axios"

export const sendLayoutMessage = async (data) => {
  const response = await axios.post(
    "http://localhost:5000/api/chat",
    data
  )

  return response.data
}