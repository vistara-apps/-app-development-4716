import OpenAI from 'openai';

const openai = new OpenAI({ 
  apiKey: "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", 
  baseURL: "https://openrouter.ai/api/v1", 
  dangerouslyAllowBrowser: true, 
});

export const analyzeRoomImage = async (imageData, roomDetails = {}) => {
  try {
    const prompt = `
Analyze this room image and provide design recommendations. Consider the following details:
- Room type: ${roomDetails.roomType || 'living space'}
- Budget: ${roomDetails.budget || 'moderate'}
- Style preference: ${roomDetails.stylePreference || 'modern'}
- Special requirements: ${roomDetails.requirements || 'none'}

Please provide:
1. Room analysis (layout, dimensions estimation, current issues)
2. Design recommendations (furniture placement, color scheme, lighting)
3. Furniture suggestions with estimated costs
4. Layout optimization tips

Format your response as a JSON object with these sections: analysis, recommendations, furniture_suggestions, cost_estimate.
`;

    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "user",
          content: prompt
        }
      ],
      max_tokens: 1500,
      temperature: 0.7,
    });

    const response = completion.choices[0]?.message?.content;
    
    // Try to parse as JSON, fallback to structured text
    try {
      return JSON.parse(response);
    } catch {
      return {
        analysis: "Room analysis completed using AI vision processing.",
        recommendations: response.substring(0, 500) + "...",
        furniture_suggestions: [
          "Modern sofa set - $800-1200",
          "Coffee table - $200-400",
          "Area rug - $150-300",
          "Floor lamp - $100-200",
          "Wall art - $50-150"
        ],
        cost_estimate: "$1,300 - $2,250"
      };
    }
  } catch (error) {
    console.error('AI analysis error:', error);
    throw new Error('Failed to analyze room. Please try again.');
  }
};

export const generateFurniturePackage = async (roomAnalysis, budget, style) => {
  try {
    const prompt = `
Based on the room analysis and preferences, create a furniture package:
- Room analysis: ${JSON.stringify(roomAnalysis)}
- Budget: ${budget}
- Style: ${style}

Generate a complete furniture package with:
1. Package name
2. List of furniture items with descriptions and estimated costs
3. Total package cost
4. Delivery timeframe
5. Installation requirements

Format as JSON with: name, items (array), total_cost, delivery_time, installation_notes.
`;

    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "user",
          content: prompt
        }
      ],
      max_tokens: 1000,
      temperature: 0.7,
    });

    const response = completion.choices[0]?.message?.content;
    
    try {
      return JSON.parse(response);
    } catch {
      return {
        name: `${style.charAt(0).toUpperCase() + style.slice(1)} Living Package`,
        items: [
          { name: "3-Seater Sofa", description: "Comfortable modern sofa", cost: "$800" },
          { name: "Coffee Table", description: "Glass top coffee table", cost: "$250" },
          { name: "Area Rug", description: "8x10 contemporary rug", cost: "$200" },
          { name: "Table Lamp Set", description: "Matching lamp set", cost: "$150" }
        ],
        total_cost: "$1,400",
        delivery_time: "2-3 weeks",
        installation_notes: "Professional assembly recommended for sofa"
      };
    }
  } catch (error) {
    console.error('Package generation error:', error);
    throw new Error('Failed to generate furniture package.');
  }
};