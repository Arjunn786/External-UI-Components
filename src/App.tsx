import React, { useState } from 'react';
import FeedbackForm from './components/apps/FeedbackForm';
import ImageSlideshow from './components/apps/ImageSlideshow';
import TodoList from './components/apps/TodoList';
import { Card, CardHeader, CardTitle, CardContent } from './components/ui/card';

type AppType = 'feedback' | 'slideshow' | 'todo';

function App() {
  const [currentApp, setCurrentApp] = useState<AppType>('feedback');

  const apps = [
    { id: 'feedback' as AppType, name: 'Feedback Form', description: 'Collect user feedback with form validation' },
    { id: 'slideshow' as AppType, name: 'Image Slideshow', description: 'Browse through images with navigation' },
    { id: 'todo' as AppType, name: 'Todo List', description: 'Manage your tasks and mark them complete' }
  ];

  const renderCurrentApp = () => {
    switch (currentApp) {
      case 'feedback':
        return <FeedbackForm />;
      case 'slideshow':
        return <ImageSlideshow />;
      case 'todo':
        return <TodoList />;
      default:
        return <FeedbackForm />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <h1 className="text-2xl font-bold text-gray-900">
            External UI Components Demo
          </h1>
          <p className="text-gray-600 mt-1">
            Showcasing shadcn/ui components in three different applications
          </p>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex space-x-8">
            {apps.map((app) => (
              <button
                key={app.id}
                onClick={() => setCurrentApp(app.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  currentApp === app.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {app.name}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* App Description */}
      <div className="max-w-6xl mx-auto px-6 py-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <h2 className="text-xl font-semibold mb-2">
                {apps.find(app => app.id === currentApp)?.name}
              </h2>
              <p className="text-gray-600">
                {apps.find(app => app.id === currentApp)?.description}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 pb-12">
        {renderCurrentApp()}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-auto">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="text-center text-gray-500">
            <p>Built with React, TypeScript, and shadcn/ui components</p>
            <div className="mt-4 flex justify-center space-x-6 text-sm">
              <span>🎯 Feedback Form: Card, Input, Textarea, Button</span>
              <span>🖼️ Image Slideshow: Card, Button, Navigation</span>
              <span>📝 Todo List: Input, Button, Card, Checkbox</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;