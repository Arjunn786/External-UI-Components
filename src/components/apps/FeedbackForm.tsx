import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Button } from '../ui/button';

interface FormData {
  name: string;
  email: string;
  feedback: string;
}

interface SubmittedData extends FormData {
  id: number;
  timestamp: string;
}

const FeedbackForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    feedback: ''
  });
  const [submittedData, setSubmittedData] = useState<SubmittedData[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.feedback) {
      const newSubmission: SubmittedData = {
        ...formData,
        id: Date.now(),
        timestamp: new Date().toLocaleString()
      };
      setSubmittedData(prev => [...prev, newSubmission]);
      setFormData({ name: '', email: '', feedback: '' });
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Feedback Form</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-2">
                Name
              </label>
              <Input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-2">
                Email
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label htmlFor="feedback" className="block text-sm font-medium mb-2">
                Feedback
              </label>
              <Textarea
                id="feedback"
                name="feedback"
                value={formData.feedback}
                onChange={handleChange}
                required
              />
            </div>
            <Button type="submit">
              Submit Feedback
            </Button>
          </form>
        </CardContent>
      </Card>

      {submittedData.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Submitted Feedback</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {submittedData.map((item) => (
                <div key={item.id} className="border-b pb-4 last:border-b-0">
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div><strong>Name:</strong> {item.name}</div>
                    <div><strong>Email:</strong> {item.email}</div>
                    <div className="col-span-2"><strong>Feedback:</strong> {item.feedback}</div>
                    <div className="col-span-2 text-gray-500 text-xs">
                      <strong>Submitted:</strong> {item.timestamp}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default FeedbackForm;