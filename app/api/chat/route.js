import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { messages } = await request.json();

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile', // atau model lain: mixtral-8x7b-32768, llama2-70b-4096
        messages: [
          {
            role: 'system',
            content: 'Kamu adalah asisten AI yang membantu dan ramah. Selalu jawab dalam bahasa Indonesia yang sopan dan mudah dimengerti.'
          },
          ...messages
        ],
        temperature: 0.7,
        max_tokens: 1024,
        top_p: 1,
        stream: false,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error('Groq API Error:', error);
      throw new Error('Failed to get response from Groq API');
    }

    const data = await response.json();
    const assistantMessage = data.choices[0]?.message?.content || 'Tidak ada respons';

    return NextResponse.json({ message: assistantMessage });
  } catch (error) {
    console.error('Error in chat API:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}