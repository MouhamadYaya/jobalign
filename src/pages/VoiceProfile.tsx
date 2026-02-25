import { useState, useEffect } from 'react';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Loader2, Mic } from 'lucide-react';

export default function VoiceProfile() {
  const [samples, setSamples] = useState<string[]>(['', '', '']);
  const [profile, setProfile] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetch('/api/voice')
      .then(res => res.json())
      .then(data => {
        if (data && data.style_params) {
          setProfile(data.style_params);
        }
        if (data && data.sample_texts) {
           // Ensure we have at least 3 inputs
           const loadedSamples = data.sample_texts;
           while(loadedSamples.length < 3) loadedSamples.push('');
           setSamples(loadedSamples);
        }
      });
  }, []);

  const handleSampleChange = (index: number, value: string) => {
    const newSamples = [...samples];
    newSamples[index] = value;
    setSamples(newSamples);
  };

  const handleAnalyze = async () => {
    const validSamples = samples.filter(s => s.trim().length > 0);
    if (validSamples.length === 0) return;
    
    setIsLoading(true);
    try {
      const res = await fetch('/api/voice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ samples: validSamples }),
      });
      const data = await res.json();
      if (res.ok) {
        setProfile(data.profile);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <h1 className="text-2xl font-bold text-white">Voice Profile</h1>
      <p className="text-gray-400">Teach Pronto your writing style by providing examples of your past emails or cover letters.</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <Card className="bg-gray-900 border-gray-800 text-white">
          <CardHeader>
            <CardTitle>Writing Samples</CardTitle>
            <CardDescription>Paste 2-3 examples of your writing.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {samples.map((sample, index) => (
              <div key={index}>
                <label className="text-sm text-gray-500 mb-1 block">Sample {index + 1}</label>
                <textarea
                  className="w-full h-32 rounded-md border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Paste text here..."
                  value={sample}
                  onChange={(e) => handleSampleChange(index, e.target.value)}
                />
              </div>
            ))}
            <Button onClick={handleAnalyze} disabled={isLoading} className="w-full">
              {isLoading ? <Loader2 className="animate-spin mr-2" /> : 'Analyze My Voice'}
            </Button>
          </CardContent>
        </Card>

        {/* Results Section */}
        <div className="space-y-6">
          {profile ? (
            <Card className="bg-gray-900 border-gray-800 text-white">
              <CardHeader>
                <CardTitle className="flex items-center"><Mic className="mr-2 text-purple-500" /> Your Voice Profile</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider">Tone</h3>
                  <p className="text-lg text-white">{profile.tone}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider">Sentence Structure</h3>
                  <p className="text-lg text-white">{profile.sentenceLength}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider">Vocabulary</h3>
                  <p className="text-lg text-white">{profile.vocabulary}</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider">Description</h3>
                  <p className="text-gray-300 italic">"{profile.description}"</p>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider">Keywords</h3>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {profile.keywords?.map((k: string, i: number) => (
                      <span key={i} className="px-2 py-1 bg-gray-800 rounded text-sm text-blue-400">{k}</span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500 border-2 border-dashed border-gray-800 rounded-lg">
              Analyze your samples to see your profile
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
