import React from 'react';
import { ToolTemplate } from '../components/ToolTemplate';
import { TrendingUp, FileText, Image, Video, MessageSquare, Sparkles } from 'lucide-react';

const ContentCalendarInterface = () => (
  <div data-testid="content-calendar-interface">
    <p className="text-[#64748b] mb-4">Your monthly content calendar will be generated here.</p>
    <div className="p-6 bg-[#F8FAFF] rounded-lg">
      <p className="text-center text-[#4E5674] font-semibold">
        Content calendar template coming soon...
      </p>
    </div>
  </div>
);

const CaptionWriterInterface = () => (
  <div data-testid="caption-writer-interface">
    <textarea 
      className="form-input min-h-32 mb-4" 
      placeholder="Describe what you want to post about..."
      data-testid="caption-input"
    />
    <button className="btn-primary" data-testid="generate-caption-button">
      Generate Caption
    </button>
    <div className="mt-6 p-6 bg-[#F8FAFF] rounded-lg">
      <p className="text-[#4E5674]">AI-generated captions will appear here...</p>
    </div>
  </div>
);

const ImageResizerInterface = () => (
  <div data-testid="image-resizer-interface">
    <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center mb-4">
      <p className="text-[#64748b]">Drag and drop an image or click to upload</p>
      <input type="file" accept="image/*" className="hidden" data-testid="image-upload" />
    </div>
    <div className="grid grid-cols-2 gap-4">
      <button className="btn-secondary" data-testid="resize-instagram">Instagram (1080x1080)</button>
      <button className="btn-secondary" data-testid="resize-twitter">Twitter (1200x675)</button>
      <button className="btn-secondary" data-testid="resize-facebook">Facebook (1200x630)</button>
      <button className="btn-secondary" data-testid="resize-linkedin">LinkedIn (1200x627)</button>
    </div>
  </div>
);

const VideoTrimmerInterface = () => (
  <div data-testid="video-trimmer-interface">
    <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center mb-4">
      <p className="text-[#64748b]">Upload a video file to trim</p>
      <input type="file" accept="video/*" className="hidden" data-testid="video-upload" />
    </div>
    <p className="text-center text-[#4E5674]">Video trimming interface coming soon...</p>
  </div>
);

const EngagementCalculatorInterface = () => (
  <div data-testid="engagement-calculator-interface">
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-[#4E5674] mb-2">Total Followers</label>
        <input type="number" className="form-input" placeholder="10000" data-testid="followers-input" />
      </div>
      <div>
        <label className="block text-sm font-medium text-[#4E5674] mb-2">Total Engagement (Likes + Comments)</label>
        <input type="number" className="form-input" placeholder="500" data-testid="engagement-input" />
      </div>
      <button className="btn-primary w-full" data-testid="calculate-button">
        Calculate Engagement Rate
      </button>
      <div className="p-6 bg-[#F8FAFF] rounded-lg mt-6">
        <p className="text-center text-[#4E5674]">Your engagement rate will appear here...</p>
      </div>
    </div>
  </div>
);

const AIPostGeneratorInterface = () => (
  <div data-testid="ai-post-generator-interface">
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-[#4E5674] mb-2">Topic or Keywords</label>
        <input type="text" className="form-input" placeholder="e.g., product launch, sale announcement" data-testid="post-topic-input" />
      </div>
      <div>
        <label className="block text-sm font-medium text-[#4E5674] mb-2">Platform</label>
        <select className="form-input" data-testid="platform-select">
          <option>Instagram</option>
          <option>Facebook</option>
          <option>Twitter/X</option>
          <option>LinkedIn</option>
        </select>
      </div>
      <button className="btn-primary w-full" data-testid="generate-post-button">
        Generate Post
      </button>
      <div className="p-6 bg-[#F8FAFF] rounded-lg mt-6">
        <p className="text-[#4E5674]">AI-generated post content will appear here...</p>
      </div>
    </div>
  </div>
);

export const ContentCalendar = () => (
  <ToolTemplate
    icon={TrendingUp}
    title="Content Calendar"
    description="Plan your content with our free monthly calendar template"
    toolInterface={<ContentCalendarInterface />}
  />
);

export const CaptionWriter = () => (
  <ToolTemplate
    icon={FileText}
    title="Caption Writer"
    description="AI-powered captions for Instagram, Facebook, and LinkedIn"
    toolInterface={<CaptionWriterInterface />}
  />
);

export const ImageResizer = () => (
  <ToolTemplate
    icon={Image}
    title="Image Resizer"
    description="Resize images for all social platforms instantly"
    toolInterface={<ImageResizerInterface />}
  />
);

export const VideoTrimmer = () => (
  <ToolTemplate
    icon={Video}
    title="Video Trimmer"
    description="Trim and optimize videos for social media"
    toolInterface={<VideoTrimmerInterface />}
  />
);

export const EngagementCalculator = () => (
  <ToolTemplate
    icon={MessageSquare}
    title="Engagement Calculator"
    description="Calculate your engagement rate and benchmarks"
    toolInterface={<EngagementCalculatorInterface />}
  />
);

export const AIPostGenerator = () => (
  <ToolTemplate
    icon={Sparkles}
    title="AI Post Generator"
    description="Generate social media posts with AI in seconds"
    toolInterface={<AIPostGeneratorInterface />}
  />
);
