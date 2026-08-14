import React, { useState } from 'react';
import { BookOpen, Search, Code2, ArrowRight, CheckCircle2, ChevronRight, Terminal } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Input, SearchInput } from '../components/ui/Input';
import { CodeSnippet } from '../components/shared/CodeSnippet';
import { MOCK_DOCS, DocSection } from '../data/mockDocs';

export const DocsPage: React.FC = () => {
  const [activeSectionId, setActiveSectionId] = useState('quickstart');
  const [searchQuery, setSearchQuery] = useState('');

  const activeDoc = MOCK_DOCS.find((d) => d.id === activeSectionId) || MOCK_DOCS[0];

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Developer Documentation & API Guides
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Complete guide to integrating Apex Pulse telemetry, synthetic heartbeats, and OpenTelemetry.
          </p>
        </div>

        <div className="w-full sm:w-64">
          <SearchInput
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search docs..."
          />
        </div>
      </div>

      {/* DOCS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* SIDEBAR NAVIGATION */}
        <div className="space-y-2">
          <h4 className="text-2xs font-semibold text-slate-400 uppercase tracking-wider px-3 mb-2">
            DOCUMENTATION TOPICS
          </h4>
          {MOCK_DOCS.map((doc) => {
            const isActive = doc.id === activeSectionId;
            return (
              <button
                key={doc.id}
                onClick={() => setActiveSectionId(doc.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-medium transition-colors text-left ${
                  isActive
                    ? 'bg-brand-50 text-brand-700 dark:bg-brand-950 dark:text-brand-300 font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span>{doc.title}</span>
                <ChevronRight className={`w-4 h-4 text-slate-400 ${isActive ? 'text-brand-500' : ''}`} />
              </button>
            );
          })}
        </div>

        {/* MAIN DOCUMENTATION CONTENT */}
        <Card className="md:col-span-3 p-6 sm:p-8 space-y-6">
          <div className="space-y-2 border-b border-slate-100 dark:border-slate-800 pb-4">
            <span className="text-3xs font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-wider">
              {activeDoc.category}
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">{activeDoc.title}</h2>
          </div>

          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {activeDoc.content}
          </p>

          {/* CODE SNIPPETS */}
          {activeDoc.codeSnippets && (
            <div className="space-y-6 pt-4">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <Code2 className="w-4 h-4 text-brand-500" /> Integration Snippets
              </h3>
              {activeDoc.codeSnippets.map((snip, i) => (
                <div key={i} className="space-y-2">
                  <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {snip.label}
                  </div>
                  <CodeSnippet code={snip.code} language={snip.language} />
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};
