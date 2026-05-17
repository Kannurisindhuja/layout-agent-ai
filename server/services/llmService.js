import Anthropic
from "@anthropic-ai/sdk"

const client =
  new Anthropic({

    apiKey:
      process.env
        .ANTHROPIC_API_KEY
  })

export async function callLLM(
  systemPrompt,
  history,
  userMessage
) {

  const response =
    await client.messages.create({

      model:
        "claude-3-5-sonnet-20241022",

      max_tokens: 1024,

      system: systemPrompt,

      messages: [

        ...history,

        {
          role: "user",
          content: userMessage
        }
      ]
    })

  const text =
    response.content[0].text

  return JSON.parse(text)
}