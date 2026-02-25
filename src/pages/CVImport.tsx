import { useState, useEffect } from 'react';
import React from 'react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Loader2, Save, Upload } from 'lucide-react';

export default function CVImport() {
  const [file, setFile] = useState<File | null>(null);
  const [cvData, setCvData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    fetch('/api/cv')
      .then(res => res.json())
      .then(data => {
        if (data && data.structured_data) {
          setCvData(data.structured_data);
        }
      });
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setIsLoading(true);
    const formData = new FormData();
    formData.append('cv', file);

    try {
      const res = await fetch('/api/cv/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (res.ok) {
        setCvData(data.structuredData);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      // In a real app, we'd have the ID available. For now, we assume the user has one CV.
      // The backend route PUT /api/cv/:id requires an ID. 
      // But the GET /api/cv returns the whole object including ID.
      // Let's fetch the ID first or store it.
      // Actually, let's just use a new route or modify the PUT to not need ID if we only have one.
      // But wait, the GET returns { id, ... }. So we should store the ID.
      
      // Let's refactor useEffect to store the full CV object.
      const res = await fetch('/api/cv');
      const currentCv = await res.json();
      
      if (currentCv && currentCv.id) {
         await fetch(`/api/cv/${currentCv.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ structuredData: cvData }),
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  if (!cvData && !isLoading) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="bg-gray-900 border-gray-800 text-white">
          <CardHeader>
            <CardTitle>Import your CV</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="border-2 border-dashed border-gray-700 rounded-lg p-8 text-center hover:border-blue-500 transition-colors">
              <Upload className="w-12 h-12 mx-auto text-gray-500 mb-4" />
              <p className="text-gray-400 mb-4">Upload your CV (PDF) to get started</p>
              <Input
                type="file"
                accept=".pdf"
                onChange={handleFileChange}
                className="bg-gray-800 border-gray-700 text-white"
              />
            </div>
            <Button onClick={handleUpload} disabled={!file} className="w-full">
              {isLoading ? <Loader2 className="animate-spin mr-2" /> : 'Upload & Parse'}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
        <span className="ml-2 text-white">Parsing your CV... This may take a moment.</span>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-white">My CV</h1>
        <Button onClick={handleSave} disabled={isSaving} className="bg-green-600 hover:bg-green-700">
          {isSaving ? <Loader2 className="animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
          Save Changes
        </Button>
      </div>

      {/* Personal Info */}
      <Card className="bg-gray-900 border-gray-800 text-white">
        <CardHeader><CardTitle>Personal Info</CardTitle></CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-400">Name</label>
            <Input
              value={cvData.personalInfo?.name || ''}
              onChange={(e) => setCvData({ ...cvData, personalInfo: { ...cvData.personalInfo, name: e.target.value } })}
              className="bg-gray-800 border-gray-700"
            />
          </div>
          <div>
            <label className="text-sm text-gray-400">Email</label>
            <Input
              value={cvData.personalInfo?.email || ''}
              onChange={(e) => setCvData({ ...cvData, personalInfo: { ...cvData.personalInfo, email: e.target.value } })}
              className="bg-gray-800 border-gray-700"
            />
          </div>
          <div>
            <label className="text-sm text-gray-400">Phone</label>
            <Input
              value={cvData.personalInfo?.phone || ''}
              onChange={(e) => setCvData({ ...cvData, personalInfo: { ...cvData.personalInfo, phone: e.target.value } })}
              className="bg-gray-800 border-gray-700"
            />
          </div>
          <div className="col-span-2">
            <label className="text-sm text-gray-400">Summary</label>
            <textarea
              className="w-full h-24 rounded-md border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={cvData.personalInfo?.summary || ''}
              onChange={(e) => setCvData({ ...cvData, personalInfo: { ...cvData.personalInfo, summary: e.target.value } })}
            />
          </div>
        </CardContent>
      </Card>

      {/* Experience */}
      <Card className="bg-gray-900 border-gray-800 text-white">
        <CardHeader><CardTitle>Experience</CardTitle></CardHeader>
        <CardContent className="space-y-6">
          {cvData.experience?.map((exp: any, index: number) => (
            <div key={index} className="border-b border-gray-800 pb-4 last:border-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-2">
                <Input
                  value={exp.title}
                  onChange={(e) => {
                    const newExp = [...cvData.experience];
                    newExp[index].title = e.target.value;
                    setCvData({ ...cvData, experience: newExp });
                  }}
                  className="bg-gray-800 border-gray-700 font-bold"
                  placeholder="Job Title"
                />
                <Input
                  value={exp.company}
                  onChange={(e) => {
                    const newExp = [...cvData.experience];
                    newExp[index].company = e.target.value;
                    setCvData({ ...cvData, experience: newExp });
                  }}
                  className="bg-gray-800 border-gray-700"
                  placeholder="Company"
                />
              </div>
              <textarea
                className="w-full h-24 rounded-md border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={exp.description}
                onChange={(e) => {
                  const newExp = [...cvData.experience];
                  newExp[index].description = e.target.value;
                  setCvData({ ...cvData, experience: newExp });
                }}
                placeholder="Description"
              />
            </div>
          ))}
          <Button
            variant="outline"
            onClick={() => setCvData({ ...cvData, experience: [...(cvData.experience || []), { title: '', company: '', description: '' }] })}
          >
            Add Experience
          </Button>
        </CardContent>
      </Card>

      {/* Education */}
      <Card className="bg-gray-900 border-gray-800 text-white">
        <CardHeader><CardTitle>Education</CardTitle></CardHeader>
        <CardContent className="space-y-6">
          {cvData.education?.map((edu: any, index: number) => (
            <div key={index} className="border-b border-gray-800 pb-4 last:border-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-2">
                <Input
                  value={edu.degree}
                  onChange={(e) => {
                    const newEdu = [...cvData.education];
                    newEdu[index].degree = e.target.value;
                    setCvData({ ...cvData, education: newEdu });
                  }}
                  className="bg-gray-800 border-gray-700 font-bold"
                  placeholder="Degree"
                />
                <Input
                  value={edu.school}
                  onChange={(e) => {
                    const newEdu = [...cvData.education];
                    newEdu[index].school = e.target.value;
                    setCvData({ ...cvData, education: newEdu });
                  }}
                  className="bg-gray-800 border-gray-700"
                  placeholder="School"
                />
              </div>
              <Input
                value={edu.year}
                onChange={(e) => {
                  const newEdu = [...cvData.education];
                  newEdu[index].year = e.target.value;
                  setCvData({ ...cvData, education: newEdu });
                }}
                className="bg-gray-800 border-gray-700"
                placeholder="Year"
              />
            </div>
          ))}
          <Button
            variant="outline"
            onClick={() => setCvData({ ...cvData, education: [...(cvData.education || []), { degree: '', school: '', year: '' }] })}
          >
            Add Education
          </Button>
        </CardContent>
      </Card>

      {/* Skills */}
      <Card className="bg-gray-900 border-gray-800 text-white">
        <CardHeader><CardTitle>Skills</CardTitle></CardHeader>
        <CardContent>
          <textarea
            className="w-full h-32 rounded-md border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={cvData.skills?.join(', ') || ''}
            onChange={(e) => setCvData({ ...cvData, skills: e.target.value.split(',').map((s: string) => s.trim()) })}
            placeholder="Comma separated skills"
          />
        </CardContent>
      </Card>
    </div>
  );
}
