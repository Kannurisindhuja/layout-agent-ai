import express from "express"

import {
  GoogleGenAI
} from "@google/genai"

const router = express.Router()

const ai = new GoogleGenAI({

  apiKey:
    process.env.GEMINI_API_KEY
})

router.post("/", async (req, res) => {

  try {

    const {
      message,
      layout
    } = req.body

    const response =
      await ai.models.generateContent({

        model:
          "gemini-2.0-flash-lite",

        contents: `

You are an advanced AI Layout Assistant.

Behave like ChatGPT.

Reply naturally and intelligently.

If the user asks about layout,
give smart UI/UX suggestions.

If the user chats casually,
respond naturally like a real AI assistant.

User message:
${message}

`
      })

    res.json({

      explanation:
        response.text,

      updatedLayout:
        layout
    })

  } catch (error) {

    console.log(error)

    res.status(500).json({

      explanation:
        error.message
    })
  }
})

export default router