import { GoogleGenerativeAI } from "@google/generative-ai";

interface Env {
  GEMINI_API_KEY: string;
}

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const { GEMINI_API_KEY } = context.env;

  if (!GEMINI_API_KEY) {
    return new Response(
      JSON.stringify({ error: "GEMINI_API_KEY is not configured in environment variables." }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  try {
    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const formData = await context.request.formData();
    const photoFile = formData.get("photo") as File;
    const height = formData.get("height") as string;
    const weight = formData.get("weight") as string;

    if (!photoFile || !height || !weight) {
      return new Response(
        JSON.stringify({ error: "Missing required profile information." }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    // Convert photo to base64 for Gemini
    const arrayBuffer = await photoFile.arrayBuffer();
    const base64Data = btoa(
      new Uint8Array(arrayBuffer).reduce((data, byte) => data + String.fromCharCode(byte), "")
    );

    const prompt = `
      사용자의 신체 정보와 사진을 바탕으로 퍼스널 스타일링 보고서를 작성해 주세요.
      
      사용자 정보:
      - 키: ${height}cm
      - 몸무게: ${weight}kg
      
      보고서 포함 내용 (한국어로 작성):
      1. 체형 분석 (주어진 정보를 바탕으로)
      2. 추천 스타일 (어떤 실루엣과 분위기가 어울리는지)
      3. 추천 컬러 팔레트
      4. 구체적인 아이템 제안 (상의, 하의, 신발 등)
      5. 피해야 할 스타일 또는 아이템
      
      답변은 마크다운(Markdown) 형식을 사용하여 읽기 좋게 구성해 주세요.
    `;

    const result = await model.generateContent([
      prompt,
      {
        inlineData: {
          data: base64Data,
          mimeType: photoFile.type,
        },
      },
    ]);

    const response = await result.response;
    const text = response.text();

    return new Response(JSON.stringify({ report: text }), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (error: any) {
    return new Response(
      JSON.stringify({ error: "Failed to generate style report: " + error.message }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
};
