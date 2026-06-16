export class AIService {
  /**
   * Parse CV text into structured JSON data
   */
  public static async parseCV(cvText: string): Promise<any> {
    try {
      const apiKey = process.env.OPENAI_API_KEY || process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey.startsWith('your_')) {
        console.warn('[AIService] API Key not configured. Returning mock CV data.');
        return this.getMockParsedCV();
      }

      // TODO: Implement OpenAI / Gemini API call for parsing
      throw new Error('AI Service Integration not fully configured');
    } catch (error) {
      console.error('Error in AIService.parseCV:', error);
      return this.getMockParsedCV();
    }
  }

  /**
   * Compare candidate CV details with Job requirements
   */
  public static async matchCVWithJob(
    cvDetails: any, 
    jobDetails: any
  ): Promise<{
    matchScore: number;
    explanation: string;
    matchingSkills: string[];
    missingSkills: string[];
  }> {
    try {
      const apiKey = process.env.OPENAI_API_KEY || process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey.startsWith('your_')) {
        console.warn('[AIService] API Key not configured. Returning mock match analysis.');
        return this.getMockMatchResult();
      }

      // TODO: Implement OpenAI / Gemini API call for matching
      throw new Error('AI Matching Service not fully configured');
    } catch (error) {
      console.error('Error in AIService.matchCVWithJob:', error);
      return this.getMockMatchResult();
    }
  }

  private static getMockParsedCV() {
    return {
      skills: ['Node.js', 'Express', 'React', 'TypeScript', 'MongoDB'],
      experienceSummary: '2 năm kinh nghiệm lập trình Fullstack Node.js/React.',
      educationSummary: 'Đại học Bách Khoa Hà Nội, ngành CNTT.',
      languages: ['Tiếng Việt', 'Tiếng Anh'],
    };
  }

  private static getMockMatchResult() {
    return {
      matchScore: 85,
      explanation: 'Ứng viên có kỹ năng NodeJS, React và TypeScript trùng khớp cao với mô tả công việc. Tuy nhiên, thiếu kinh nghiệm thực tế về Docker/Kubernetes.',
      matchingSkills: ['Node.js', 'Express', 'React', 'TypeScript'],
      missingSkills: ['Docker', 'Kubernetes'],
    };
  }
}

export default AIService;
