import OpenAI from 'openai';
import { InternalServerError } from '../../common/errors/AppError';

export class AIService {
  private static getClient() {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      console.warn('[AIService] OPENAI_API_KEY is not set. API calls will fail if not provided.');
    }
    return new OpenAI({ apiKey: apiKey || 'dummy_key' });
  }

  /**
   * Parse CV text into structured JSON data
   */
  public static async analyzeCV(cvText: string): Promise<any> {
    try {
      console.log('[AIService] Analyzing CV...');
      const openai = this.getClient();
      
      const response = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          { 
            role: 'system', 
            content: `You are an expert HR assistant. Extract information from the provided CV into JSON format matching this schema:
{
  "fullName": "string",
  "email": "string",
  "phone": "string",
  "education": ["string"],
  "experience": ["string"],
  "projects": ["string"],
  "skills": ["string"],
  "summary": "string",
  "yearsOfExperience": number,
  "targetRole": "string"
}
If information is missing, use empty strings, empty arrays, or 0. Output ONLY valid JSON.`
          },
          { role: 'user', content: `Please analyze this CV:\n\n${cvText}` }
        ],
        response_format: { type: 'json_object' },
      });

      const parsedData = JSON.parse(response.choices[0].message.content || '{}');
      console.log('[AIService] CV analysis successful');
      return parsedData;
    } catch (error) {
      console.error('[AIService] Error analyzing CV:', error);
      throw new InternalServerError('Lỗi khi phân tích CV bằng AI. Vui lòng thử lại sau.');
    }
  }

  /**
   * Parse Job Description text into structured JSON data
   */
  public static async analyzeJob(jobText: string): Promise<any> {
    try {
      console.log('[AIService] Analyzing Job Description...');
      const openai = this.getClient();
      
      const response = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          { 
            role: 'system', 
            content: `You are an expert HR assistant. Extract information from the provided Job Description into JSON format matching this schema:
{
  "title": "string",
  "requiredSkills": ["string"],
  "preferredSkills": ["string"],
  "responsibilities": ["string"],
  "experienceLevel": "string",
  "roleSummary": "string"
}
If information is missing, use empty strings or empty arrays. Output ONLY valid JSON.`
          },
          { role: 'user', content: `Please analyze this Job Description:\n\n${jobText}` }
        ],
        response_format: { type: 'json_object' },
      });

      const parsedData = JSON.parse(response.choices[0].message.content || '{}');
      console.log('[AIService] Job analysis successful');
      return parsedData;
    } catch (error) {
      console.error('[AIService] Error analyzing Job Description:', error);
      throw new InternalServerError('Lỗi khi phân tích tin tuyển dụng bằng AI. Vui lòng thử lại sau.');
    }
  }

  /**
   * Match Candidate CV with Job Description
   * Backend calculates final score. AI provides semantic extraction.
   */
  public static async matchCVWithJob(cvData: any, jobData: any): Promise<any> {
    try {
      console.log('[AIService] Performing semantic match...');
      const openai = this.getClient();
      
      const response = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          { 
            role: 'system', 
            content: `You are an expert HR matching engine. Compare the candidate's CV and the Job Description.
Extract semantic overlaps and provide a structured JSON matching this schema:
{
  "matchedSkills": ["string"],
  "missingSkills": ["string"],
  "semanticRoleMatchScore": number (0-100),
  "semanticExperienceMatchScore": number (0-100),
  "semanticEducationMatchScore": number (0-100),
  "strengths": ["string"],
  "weaknesses": ["string"],
  "recommendation": "string"
}
Output ONLY valid JSON.`
          },
          { role: 'user', content: `CV Data:\n${JSON.stringify(cvData)}\n\nJob Data:\n${JSON.stringify(jobData)}` }
        ],
        response_format: { type: 'json_object' },
      });

      const semanticData = JSON.parse(response.choices[0].message.content || '{}');
      
      // Backend explicit calculation formula
      const requiredCount = Array.isArray(jobData.requiredSkills) ? jobData.requiredSkills.length : 0;
      const matchedCount = Array.isArray(semanticData.matchedSkills) ? semanticData.matchedSkills.length : 0;
      
      const skillMatch = requiredCount > 0 ? Math.round((matchedCount / requiredCount) * 100) : 100;
      const experienceMatch = semanticData.semanticExperienceMatchScore || 0;
      const educationMatch = semanticData.semanticEducationMatchScore || 0;
      const roleMatch = semanticData.semanticRoleMatchScore || 0;

      // Weighted average: Skills 40%, Experience 30%, Role 20%, Education 10%
      const totalScore = Math.round(
        (skillMatch * 0.4) + 
        (experienceMatch * 0.3) + 
        (roleMatch * 0.2) + 
        (educationMatch * 0.1)
      );

      return {
        totalScore,
        subScores: {
          skillMatch: Math.min(skillMatch, 100),
          experienceMatch,
          educationMatch,
          roleMatch
        },
        matchedSkills: semanticData.matchedSkills || [],
        missingSkills: semanticData.missingSkills || [],
        strengths: semanticData.strengths || [],
        weaknesses: semanticData.weaknesses || [],
        recommendation: semanticData.recommendation || 'Không có nhận xét thêm'
      };
    } catch (error) {
      console.error('[AIService] Error matching CV and Job:', error);
      throw new InternalServerError('Lỗi khi đối sánh ứng viên và công việc bằng AI. Vui lòng thử lại sau.');
    }
  }

  /**
   * Suggest CV improvements
   */
  public static async improveCV(cvData: any, jobData: any): Promise<any> {
    try {
      console.log('[AIService] Generating CV improvements...');
      const openai = this.getClient();
      
      const response = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          { 
            role: 'system', 
            content: `You are an expert Career Coach. Suggest how the candidate can improve their CV for this specific Job.
Respond in JSON matching this schema:
{
  "rewrites": ["string"],
  "missingSkillsToLearn": ["string"],
  "achievementsToAdd": ["string"],
  "keywordsToOptimize": ["string"],
  "layoutSuggestions": ["string"]
}
Output ONLY valid JSON.`
          },
          { role: 'user', content: `CV:\n${JSON.stringify(cvData)}\n\nJob:\n${JSON.stringify(jobData)}` }
        ],
        response_format: { type: 'json_object' },
      });

      return JSON.parse(response.choices[0].message.content || '{}');
    } catch (error) {
      console.error('[AIService] Error improving CV:', error);
      throw new InternalServerError('Lỗi khi gợi ý cải thiện CV bằng AI. Vui lòng thử lại sau.');
    }
  }

  /**
   * Generate Interview Questions
   */
  public static async generateInterviewQuestions(cvData: any, jobData: any): Promise<any> {
    try {
      console.log('[AIService] Generating Interview Questions...');
      const openai = this.getClient();
      
      const response = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          { 
            role: 'system', 
            content: `You are an expert Technical Interviewer. Generate interview questions tailored to the candidate's CV and the Job Description.
Respond in JSON matching this schema:
{
  "technical": [{ "question": "string", "hint": "string" }],
  "behavioral": [{ "question": "string", "hint": "string" }],
  "scenario": [{ "question": "string", "hint": "string" }],
  "followUp": [{ "question": "string", "hint": "string" }]
}
Output ONLY valid JSON.`
          },
          { role: 'user', content: `CV:\n${JSON.stringify(cvData)}\n\nJob:\n${JSON.stringify(jobData)}` }
        ],
        response_format: { type: 'json_object' },
      });

      return JSON.parse(response.choices[0].message.content || '{}');
    } catch (error) {
      console.error('[AIService] Error generating interview questions:', error);
      throw new InternalServerError('Lỗi khi tạo câu hỏi phỏng vấn bằng AI. Vui lòng thử lại sau.');
    }
  }
}

export default AIService;
