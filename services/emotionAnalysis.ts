interface AnalysisResult {
  emotion: string;
  confidence: number;
}

interface GeminiResponse {
  candidates: Array<{
    content: {
      parts: Array<{
        text: string;
      }>;
    };
  }>;
}

const EMOTIONS = ['joy', 'sadness', 'anger', 'fear', 'love', 'surprise', 'neutral'];
const GEMINI_API_KEY = '';

export const analyzeEmotion = async (text: string): Promise<AnalysisResult | undefined> => {
  try {   
    const systemPrompt = `You are an emotion analysis expert. Analyze the emotional content of the journal entry and classify it into one of these emotions: ${EMOTIONS.join(', ')}. Return ONLY a JSON object with two fields: "emotion" (string, one of the listed emotions) and "confidence" (number between 0-100).`;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `${systemPrompt}\n\nJournal entry: ${text}`
              }
            ]
          }
        ]
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to analyze emotion');
    }

    const data = await response.json() as GeminiResponse;
    
    if (!data.candidates || !data.candidates[0] || !data.candidates[0].content || !data.candidates[0].content.parts[0]) {
      throw new Error('Invalid Gemini API response');
    }
    
    const completionText = data.candidates[0].content.parts[0].text;
    
    let result;
    try {
      const jsonMatch = completionText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        result = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('No JSON found in response');
      }
    } catch (parseError) {
      console.error('Error parsing emotion analysis result:', parseError);
    }
    
    if (!result.emotion || !EMOTIONS.includes(result.emotion) || 
        typeof result.confidence !== 'number' || 
        result.confidence < 0 || result.confidence > 100) {
      throw new Error('Invalid emotion analysis response');
    }
    
    return {
      emotion: result.emotion,
      confidence: result.confidence
    };
  } catch (error) {
    console.error('Error analyzing emotion:', error);
  }
};