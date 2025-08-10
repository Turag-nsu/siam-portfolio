import mongoose from 'mongoose'

const MONGODB_URI = process.env.MONGODB_URI!

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable inside .env.local')
}

// Type for cached mongoose connection
interface CachedMongoose {
  conn: typeof mongoose | null
  promise: Promise<typeof mongoose> | null
}

// Declare global augmentation for mongoose caching
declare global {
  var mongoose: CachedMongoose | undefined
}

const cached: CachedMongoose = global.mongoose || { conn: null, promise: null }

if (!global.mongoose) {
  global.mongoose = cached
}

async function connectDB() {
  if (cached.conn) {
    return cached.conn
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    }

    cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => {
      return mongoose
    })
  }

  try {
    cached.conn = await cached.promise
  } catch (e) {
    cached.promise = null
    throw e
  }

  return cached.conn
}

export default connectDB

// Blog Post Schema
const BlogPostSchema = new mongoose.Schema({
  title: { type: String, required: true },
  excerpt: { type: String, required: true },
  content: { type: String, required: true },
  author: { type: String, required: true },
  publishedAt: { type: String, required: true },
  tags: [{ type: String }],
  image: { type: String },
  readTime: { type: String, required: true },
}, {
  timestamps: true,
})

// About Data Schema
const AboutDataSchema = new mongoose.Schema({
  education: {
    degree: { type: String, required: true },
    university: { type: String, required: true },
    period: { type: String, required: true },
    details: { type: String, required: true },
  },
  researchExperience: {
    position: { type: String, required: true },
    lab: { type: String, required: true },
    supervisor: { type: String, required: true },
    focusAreas: [{ type: String }],
  },
  achievements: [{ type: String }],
  skills: {
    technical: [{ type: String }],
    research: [{ type: String }],
    tools: [{ type: String }],
  },
}, {
  timestamps: true,
})

// Publication Schema
const PublicationSchema = new mongoose.Schema({
  title: { type: String, required: true },
  authors: [{ type: String }],
  venue: { type: String, required: true },
  year: { type: String, required: true },
  type: { 
    type: String, 
    enum: ['journal', 'conference', 'workshop', 'preprint'], 
    required: true 
  },
  doi: { type: String },
  abstract: { type: String },
  keywords: [{ type: String }],
  status: { type: String, required: true },
}, {
  timestamps: true,
})

// Export models
export const BlogPost = mongoose.models.BlogPost || mongoose.model('BlogPost', BlogPostSchema)
export const AboutData = mongoose.models.AboutData || mongoose.model('AboutData', AboutDataSchema)
export const Publication = mongoose.models.Publication || mongoose.model('Publication', PublicationSchema)
