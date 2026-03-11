import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const aiBaseUrl = Deno.env.get('ONSPACE_AI_BASE_URL');
    const aiApiKey = Deno.env.get('ONSPACE_AI_API_KEY');

    if (!aiBaseUrl || !aiApiKey) {
      throw new Error('AI service not configured');
    }
    const aiResponse = await fetch(`${aiBaseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${aiApiKey}`,
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          {
            role: 'system',
            content: 'You are a thoughtful life philosopher who writes short inspirational reflections. Write in a warm, authentic American English style. Keep it very concise (1 short sentence, maximum 15 words), relatable, and uplifting.'
          },
          {
            role: 'user',
            content: 'Generate a very short life reflection about capturing moments, memories, or finding beauty in everyday life. Make it brief and heartfelt, maximum 15 words.'
          }
        ],
        temperature: 0.9,
        max_tokens: 50,
      }),
    });

    if (!aiResponse.ok) {
      const errorText = await aiResponse.text();
      throw new Error(`AI API Error: ${errorText}`);
    }

    const aiData = await aiResponse.json();
    const reflection = aiData.choices?.[0]?.message?.content?.trim();

    if (!reflection) {
      throw new Error('No reflection generated');
    }

    return new Response(
      JSON.stringify({ reflection }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );
  } catch (error) {
    console.error('Error generating reflection:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      }
    );
  }
});