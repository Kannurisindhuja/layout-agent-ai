import { useState } from 'react'

import axios from 'axios'

import initialLayout from '../data/initialLayout.json'

export function useLayoutAgent() {

  const [layout, setLayout] =
    useState(initialLayout)

  const [messages, setMessages] =
    useState([])

  const [loading, setLoading] =
    useState(false)

  const sendMessage = async (text) => {

    const newUserMsg = {
      role: 'user',
      content: text
    }

    setMessages((prev) => [
      ...prev,
      newUserMsg
    ])

    setLoading(true)

    try {

      const { data } =
        await axios.post(
          'http://localhost:5000/api/chat',
          {
            message: text,
            layout,
            history:
              messages.slice(-6)
          }
        )

      setLayout(
        data.updatedLayout
      )

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',

          content:
            data.explanation
        }
      ])

    } catch (err) {

      console.log(err)

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',

          content:
            err.response?.data?.explanation
            || err.message
        }
      ])

    } finally {

      setLoading(false)
    }
  }

  return {

    layout,
    messages,
    loading,
    sendMessage
  }
}