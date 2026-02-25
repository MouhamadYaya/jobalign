import { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Loader2, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';

export default function JobAnalysis() {
  const [jobDescription, setJobDescription] = useState('');
  const [analysis, setAnalysis] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!jobDescription) return;
    setIsLoading(true);
    setError('');
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobDescription }),
      });
      const data = await res.json();
      if (res.ok) {
        setAnalysis(data);
      } else {
        setError(data.error || 'Analysis failed');
      }
    } catch (err) {
      setError('Analysis failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <h1 className="text-2xl font-bold text-white">Analyze Job Offer</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <Card className="bg-gray-900 border-gray-800 text-white h-fit">
          <CardHeader>
            <CardTitle>Job Description</CardTitle>
            <CardDescription>Paste the job offer text here.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <textarea
              className="w-full h-64 rounded-md border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Paste job description..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
            />
            <Button onClick={handleAnalyze} disabled={isLoading || !jobDescription} className="w-full">
              {isLoading ? <Loader2 className="animate-spin mr-2" /> : 'Analyze Match'}
            </Button>
            {error && <p className="text-red-500 text-sm">{error}</p>}
          </CardContent>
        </Card>

        {/* Results Section */}
        <div className="space-y-6">
          {analysis ? (
            <>
              {/* Score */}
              <Card className="bg-gray-900 border-gray-800 text-white">
                <CardHeader>
                  <CardTitle>Match Score</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center justify-center py-8">
                  <div className="relative w-32 h-32 flex items-center justify-center rounded-full border-4 border-blue-600">
                    <span className="text-4xl font-bold text-white">{analysis.score}%</span>
                  </div>
                </CardContent>
              </Card>

              {/* Strengths */}
              <Card className="bg-gray-900 border-gray-800 text-white">
                <CardHeader>
                  <CardTitle className="text-green-500 flex items-center"><CheckCircle className="mr-2" /> Strengths</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc list-inside space-y-1 text-gray-300">
                    {analysis.strengths?.map((s: string, i: number) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Gaps */}
              <Card className="bg-gray-900 border-gray-800 text-white">
                <CardHeader>
                  <CardTitle className="text-red-500 flex items-center"><XCircle className="mr-2" /> Gaps</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc list-inside space-y-1 text-gray-300">
                    {analysis.gaps?.map((s: string, i: number) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Recommendations */}
              <Card className="bg-gray-900 border-gray-800 text-white">
                <CardHeader>
                  <CardTitle className="text-yellow-500 flex items-center"><AlertTriangle className="mr-2" /> Recommendations</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-gray-300">
                    {analysis.recommendations?.map((rec: string, i: number) => (
                      <li key={i} className="flex items-start">
                        <span className="mr-2 mt-1 text-blue-500">•</span>
                        {rec}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500 border-2 border-dashed border-gray-800 rounded-lg">
              Results will appear here
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
