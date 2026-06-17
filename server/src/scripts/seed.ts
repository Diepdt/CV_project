import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from '../modules/users/user.model';
import Company from '../modules/companies/company.model';
import Job from '../modules/jobs/job.model';
import Skill from '../modules/skills/skill.model';

dotenv.config();

const DB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/cv_project';

const seedData = async () => {
  try {
    console.log('Connecting to database...');
    await mongoose.connect(DB_URI);
    console.log('Connected to database.');

    console.log('Clearing old data...');
    await User.deleteMany({});
    await Company.deleteMany({});
    await Job.deleteMany({});
    await Skill.deleteMany({});

    console.log('Seeding skills...');
    const skillsData = [
      { name: 'JavaScript', category: 'frontend' },
      { name: 'TypeScript', category: 'frontend' },
      { name: 'React', category: 'frontend' },
      { name: 'Node.js', category: 'backend' },
      { name: 'Express', category: 'backend' },
      { name: 'MongoDB', category: 'backend' },
      { name: 'Python', category: 'backend' },
      { name: 'Docker', category: 'devops' },
    ];
    await Skill.insertMany(skillsData);

    console.log('Seeding users...');
    const passwordHash = await bcrypt.hash('123456', 10);
    const users = await User.insertMany([
      { name: 'Admin', email: 'admin@recruitai.com', password: passwordHash, role: 'admin' },
      { name: 'Tech Recruiter', email: 'recruiter@tech.com', password: passwordHash, role: 'recruiter' },
      { name: 'Candidate A', email: 'candidate@example.com', password: passwordHash, role: 'candidate' },
    ]);

    const recruiter = users.find(u => u.role === 'recruiter');

    console.log('Seeding companies...');
    const company = await Company.create({
      recruiterId: recruiter!._id,
      name: 'Tech Innovators JSC',
      website: 'https://techinnovators.com',
      description: 'Leading AI tech company',
      location: 'Hanoi, Vietnam',
    });

    console.log('Seeding jobs...');
    await Job.create({
      recruiterId: recruiter!._id,
      companyId: company._id,
      title: 'Senior NodeJS Developer',
      description: 'Looking for a Senior backend engineer with NodeJS expertise.',
      requiredSkills: ['Node.js', 'Express', 'MongoDB'],
      preferredSkills: ['TypeScript', 'Docker'],
      experienceLevel: 'Senior',
      salaryRange: { min: 2000, max: 3500, currency: 'USD' },
      location: 'Hanoi',
      employmentType: 'full-time',
      status: 'active',
    });

    console.log('Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

seedData();
