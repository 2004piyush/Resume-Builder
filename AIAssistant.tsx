import React, { useState, useEffect } from 'react';
import { Sparkles, CheckCircle, X, Lightbulb, TrendingUp, Plus } from 'lucide-react';
import { AISuggestion, Resume } from '../types/resume';
import { generateAISuggestions, getSkillSuggestions, improveBulletPoint } from '../utils/aiSuggestions';

interface AIAssistantProps {
  resume: Resume;
  onApplySuggestion: (suggestion: AISuggestion) => void;
}

export default function AIAssistant({ resume, onApplySuggestion }: AIAssistantProps) {
  const [suggestions, setSuggestions] = useState<AISuggestion[]>([]);
  const [appliedSuggestions, setAppliedSuggestions] = useState<Set<string>>(new Set());
  const [skillSuggestions, setSkillSuggestions] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    generateSuggestions();
  }, [resume]);

  const generateSuggestions = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const newSuggestions = generateAISuggestions(resume);
      setSuggestions(newSuggestions);
      
      const allSkills = resume.skills.flatMap(category => category.skills);
      const newSkillSuggestions = getSkillSuggestions(allSkills);
      setSkillSuggestions(newSkillSuggestions);
      
      setIsGenerating(false);
    }, 1000);
  };

  const handleApplySuggestion = (suggestion: AISuggestion) => {
    onApplySuggestion(suggestion);
    setAppliedSuggestions(prev => new Set([...prev, suggestion.id]));
  };

  const dismissSuggestion = (suggestionId: string) => {
    setSuggestions(prev => prev.filter(s => s.id !== suggestionId));
  };

  const getSuggestionIcon = (type: string) => {
    switch (type) {
      case 'improvement':
        return <TrendingUp className="h-4 w-4 text-orange-500" />;
      case 'addition':
        return <Plus className="h-4 w-4 text-green-500" />;
      case 'optimization':
        return <Sparkles className="h-4 w-4 text-purple-500" />;
      default:
        return <Lightbulb className="h-4 w-4 text-blue-500" />;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-900">AI Assistant</h2>
            <p className="text-sm text-gray-600">Smart suggestions to improve your resume</p>
          </div>
        </div>
        <button
          onClick={generateSuggestions}
          disabled={isGenerating}
          className="px-4 py-2 bg-purple-100 hover:bg-purple-200 text-purple-700 rounded-lg transition-colors duration-200 disabled:opacity-50"
        >
          {isGenerating ? 'Analyzing...' : 'Refresh'}
        </button>
      </div>

      {/* AI Score Card */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium text-gray-900">Resume Score</h3>
            <p className="text-sm text-gray-600">Based on AI analysis</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-blue-600">
              {Math.max(65, 100 - suggestions.length * 5)}%
            </div>
            <div className="text-sm text-gray-500">Good</div>
          </div>
        </div>
        <div className="mt-3 bg-white rounded-full h-2">
          <div
            className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
            style={{ width: `${Math.max(65, 100 - suggestions.length * 5)}%` }}
          />
        </div>
      </div>

      {/* Suggestions */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-gray-900">Suggestions ({suggestions.length})</h3>
        
        {suggestions.length === 0 ? (
          <div className="text-center py-8">
            <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-3" />
            <p className="text-gray-600">Great job! Your resume looks excellent.</p>
          </div>
        ) : (
          suggestions.map((suggestion) => (
            <div
              key={suggestion.id}
              className={`border rounded-lg p-4 transition-all duration-200 ${
                appliedSuggestions.has(suggestion.id)
                  ? 'border-green-200 bg-green-50'
                  : 'border-gray-200 hover:border-blue-300 hover:shadow-md'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3 flex-1">
                  {getSuggestionIcon(suggestion.type)}
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{suggestion.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{suggestion.description}</p>
                    
                    {suggestion.original && suggestion.suggested && (
                      <div className="mt-3 space-y-2">
                        <div className="text-xs text-gray-500 uppercase tracking-wide">Before:</div>
                        <div className="text-sm text-red-700 bg-red-50 p-2 rounded">
                          {suggestion.original}
                        </div>
                        <div className="text-xs text-gray-500 uppercase tracking-wide">Suggested:</div>
                        <div className="text-sm text-green-700 bg-green-50 p-2 rounded">
                          {suggestion.suggested}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 ml-4">
                  {!appliedSuggestions.has(suggestion.id) && (
                    <>
                      <button
                        onClick={() => handleApplySuggestion(suggestion)}
                        className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded transition-colors duration-200"
                      >
                        Apply
                      </button>
                      <button
                        onClick={() => dismissSuggestion(suggestion.id)}
                        className="p-1 text-gray-400 hover:text-gray-600 transition-colors duration-200"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </>
                  )}
                  {appliedSuggestions.has(suggestion.id) && (
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Skill Suggestions */}
      {skillSuggestions.length > 0 && (
        <div className="mt-6 pt-6 border-t border-gray-200">
          <h3 className="text-lg font-medium text-gray-900 mb-3">Trending Skills</h3>
          <div className="flex flex-wrap gap-2">
            {skillSuggestions.map((skill) => (
              <button
                key={skill}
                className="px-3 py-1 bg-gray-100 hover:bg-blue-100 hover:text-blue-700 text-gray-700 text-sm rounded-full transition-colors duration-200"
              >
                + {skill}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}