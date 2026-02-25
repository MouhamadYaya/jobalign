import { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Loader2, Copy, Check } from 'lucide-react';

export default function Generator() {
  const [jobDescription, setJobDescription] = useState('');
  const [type, setType] = useState('cover_letter');
  const [generatedContent, setGeneratedContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!jobDescription) return;
    setIsLoading(true);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobDescription, type }),
      });
      const data = await res.json();
      if (res.ok) {
        setGeneratedContent(data.content);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <h1 className="text-2xl font-bold text-white">Generate Content</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <Card className="bg-gray-900 border-gray-800 text-white h-fit">
          <CardHeader>
            <CardTitle>Job & Type</CardTitle>
            <CardDescription>What do you need to write?</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Content Type</label>
              <select
                className="w-full rounded-md border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="cover_letter">Cover Letter</option>
                <option value="outreach">LinkedIn Outreach</option>
                <option value="form_answer">Application Question Answer</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-1 block">Job Description</label>
              <textarea
                className="w-full h-48 rounded-md border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Paste job description..."
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
              />
            </div>
            <Button onClick={handleGenerate} disabled={isLoading || !jobDescription} className="w-full">
              {isLoading ? <Loader2 className="animate-spin mr-2" /> : 'Generate Draft'}
            </Button>
          </CardContent>
        </Card>

        {/* Results Section */}
        <div className="space-y-6">
          {generatedContent ? (
            <Card className="bg-gray-900 border-gray-800 text-white h-full">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Generated Draft</CardTitle>
                <Button variant="ghost" size="sm" onClick={handleCopy}>
                  {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                </Button>
              </CardHeader>
              <CardContent>
                <textarea
                  className="w-full h-[500px] rounded-md border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono leading-relaxed"
                  value={generatedContent}
                  onChange={(e) => setGeneratedContent(e.target.value)}
                />
              </CardContent>
            </Card>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500 border-2 border-dashed border-gray-800 rounded-lg min-h-[300px]">
              Generated content will appear here
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
