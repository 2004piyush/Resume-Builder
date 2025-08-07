import React, { useState, useEffect } from 'react';
import { Resume, AISuggestion } from './types/resume';
import { generatePDF, saveResumeData, loadResumeData } from './utils/pdfGenerator';
import Header from './components/Header';
import ResumeForm from './components/ResumeForm';
import ResumePreview from './components/ResumePreview';
import AIAssistant from './components/AIAssistant';

const initialResume: Resume = {
  personalInfo: {
    fullName: '',
    email: '',
    phone: '',
    location: '',
    linkedIn: '',
    website: '',
    summary: ''
  },
  education: [],
  experience: [],
  projects: [],
  skills: [
    { category: 'Programming Languages', skills: [] },
    { category: 'Frameworks & Libraries', skills: [] },
    { category: 'Tools & Technologies', skills: [] }
  ],
  certifications: [],
  achievements: []
};

function App() {
  const [resume, setResume] = useState<Resume>(initialResume);
  const [activeTemplate, setActiveTemplate] = useState('modern');
  const [isSaving, setIsSaving] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [showAI, setShowAI] = useState(true);

  useEffect(() => {
    const savedResume = loadResumeData();
    if (savedResume) {
      setResume(savedResume);
    }
  }, []);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      saveResumeData(resume);
      setIsSaving(false);
    }, 500);
  };

  const handleExport = async () => {
    setIsExporting(true);
    try {
      await generatePDF('resume-preview', `${resume.personalInfo.fullName || 'resume'}.pdf`);
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const handleApplySuggestion = (suggestion: AISuggestion) => {
    // Apply AI suggestions to the resume
    if (suggestion.section === 'summary' && suggestion.suggested) {
      setResume(prev => ({
        ...prev,
        personalInfo: {
          ...prev.personalInfo,
          summary: suggestion.suggested
        }
      }));
    }
    // Add more suggestion application logic as needed
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        onSave={handleSave}
        onExport={handleExport}
        isSaving={isSaving}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Template Selector */}
        <div className="flex justify-center mb-8">
          <div className="flex bg-white rounded-lg p-1 shadow-sm border border-gray-200">
            <button
              onClick={() => setActiveTemplate('modern')}
              className={`px-6 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${
                activeTemplate === 'modern'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              Modern Template
            </button>
            <button
              onClick={() => setActiveTemplate('classic')}
              className={`px-6 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${
                activeTemplate === 'classic'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              Classic Template
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Form Column */}
          <div className="xl:col-span-1">
            <ResumeForm resume={resume} onUpdateResume={setResume} />
            
            {/* AI Assistant Toggle */}
            <div className="mt-6">
              <button
                onClick={() => setShowAI(!showAI)}
                className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-lg transition-all duration-200 transform hover:scale-105 shadow-md"
              >
                <span>{showAI ? 'Hide' : 'Show'} AI Assistant</span>
              </button>
            </div>
          </div>

          {/* Preview Column */}
          <div className="xl:col-span-2">
            <div className="sticky top-6 space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Resume Preview</h2>
                <div className="bg-gray-50 p-4 rounded-lg overflow-auto max-h-[800px]">
                  <ResumePreview resume={resume} template={activeTemplate} />
                </div>
                
                {isExporting && (
                  <div className="mt-4 flex items-center justify-center">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                    <span className="ml-2 text-sm text-gray-600">Generating PDF...</span>
                  </div>
                )}
              </div>

              {/* AI Assistant */}
              {showAI && (
                <AIAssistant resume={resume} onApplySuggestion={handleApplySuggestion} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;