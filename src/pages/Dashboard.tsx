import { Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { FileText, Search, Mic, PenTool } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Welcome to Pronto</h1>
        <p className="text-gray-400">Your AI-powered job application assistant.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gray-900 border-gray-800 text-white hover:border-blue-500 transition-colors">
          <CardHeader>
            <FileText className="w-8 h-8 text-blue-500 mb-2" />
            <CardTitle>My CV</CardTitle>
            <CardDescription>Import and manage your resume.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link to="/app/cv">
              <Button className="w-full" variant="outline">Manage CV</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="bg-gray-900 border-gray-800 text-white hover:border-blue-500 transition-colors">
          <CardHeader>
            <Search className="w-8 h-8 text-green-500 mb-2" />
            <CardTitle>Analyze Offer</CardTitle>
            <CardDescription>Check your fit for a job.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link to="/app/analyze">
              <Button className="w-full" variant="outline">Analyze</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="bg-gray-900 border-gray-800 text-white hover:border-blue-500 transition-colors">
          <CardHeader>
            <Mic className="w-8 h-8 text-purple-500 mb-2" />
            <CardTitle>Voice Profile</CardTitle>
            <CardDescription>Define your writing style.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link to="/app/voice">
              <Button className="w-full" variant="outline">Set Voice</Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="bg-gray-900 border-gray-800 text-white hover:border-blue-500 transition-colors">
          <CardHeader>
            <PenTool className="w-8 h-8 text-orange-500 mb-2" />
            <CardTitle>Generate</CardTitle>
            <CardDescription>Create cover letters & more.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link to="/app/generate">
              <Button className="w-full" variant="outline">Create</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
