import AIService from '../modules/ai/ai.service';
import Match from '../modules/matches/match.model';
import { Types } from 'mongoose';

jest.mock('../modules/matches/match.model');
jest.mock('openai', () => {
  return jest.fn().mockImplementation(() => {
    return {
      chat: {
        completions: {
          create: jest.fn().mockResolvedValue({
            choices: [
              {
                message: {
                  content: JSON.stringify({
                    matchedSkills: ['Node.js'],
                    missingSkills: ['Docker'],
                    strengths: ['Backend'],
                    weaknesses: ['DevOps'],
                    recommendation: 'Good fit',
                    semanticScore: 80,
                    roleMatchScore: 85,
                  })
                }
              }
            ]
          })
        }
      }
    };
  });
});

describe('AIService Matching', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('matchCVWithJob', () => {
    it('should calculate match score and save to db', async () => {
      const mockCV = {
        _id: new Types.ObjectId(),
        userId: new Types.ObjectId(),
        extractedData: {
          skills: ['Node.js', 'React'],
          yearsOfExperience: 3,
        }
      };
      
      const mockJob = {
        _id: new Types.ObjectId(),
        title: 'Backend Developer',
        requiredSkills: ['Node.js', 'Docker'],
        experienceLevel: 'Mid',
        description: 'Backend role'
      };

      (Match.findOneAndUpdate as jest.Mock).mockResolvedValue({
        cvId: mockCV._id,
        jobId: mockJob._id,
        totalScore: 78
      });

      const result = await AIService.matchCVWithJob(mockCV as any, mockJob as any);
      
      expect(result.subScores.skillMatch).toBeDefined();
      expect(result.subScores.experienceMatch).toBeDefined();
      expect(result.totalScore).toBeDefined();
    });
  });
});
