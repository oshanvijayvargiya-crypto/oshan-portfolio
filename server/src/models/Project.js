import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    tagline: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    category: { type: String, required: true, trim: true },
    liveUrl: { type: String, required: true, trim: true },
    repoUrl: { type: String, default: 'https://github.com/oshanvijayvargiya-crypto', trim: true },
    image: { type: String, default: null },
    accentColor: { type: String, default: '#38bdf8' },
    techStack: [{ type: String }],
    highlights: [{ type: String }],
    featured: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Project = mongoose.model('Project', projectSchema);
