import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Zap, Settings, Eye, Code2 } from "lucide-react";
import BarkRoofingExample from "../components/bark-roofing-example";
import EnhancedFormBuilder from "../components/enhanced-form-builder";
import AdvancedQuoteForm from "../components/advanced-quote-form";

interface AdvancedFormsDemoProps {
  onBack: () => void;
}

export default function AdvancedFormsDemo({ onBack }: AdvancedFormsDemoProps) {
  const [activeDemo, setActiveDemo] = useState<'overview' | 'bark-example' | 'form-builder' | 'live-form'>('overview');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('');

  if (activeDemo === 'bark-example') {
    return <BarkRoofingExample onClose={() => setActiveDemo('overview')} />;
  }

  if (activeDemo === 'form-builder') {
    return (
      <EnhancedFormBuilder 
        categoryId={selectedCategoryId || 'demo-category'}
        categoryName="Demo Category"
        onSave={(fields) => {
          console.log('Saved fields:', fields);
          setActiveDemo('overview');
        }}
        onCancel={() => setActiveDemo('overview')}
      />
    );
  }

  if (activeDemo === 'live-form') {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-2xl mx-auto">
          <div className="mb-6">
            <Button variant="outline" onClick={() => setActiveDemo('overview')} className="mb-4">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Demo Overview
            </Button>
            <h2 className="text-2xl font-bold">Live Advanced Form Demo</h2>
            <p className="text-gray-600">Interactive form with conditional logic and smart progression</p>
          </div>
          <AdvancedQuoteForm
            categoryId="demo-category"
            categoryName="Roofing Services"
            onClose={() => setActiveDemo('overview')}
            onComplete={(leadId) => {
              console.log('Form completed:', leadId);
              setActiveDemo('overview');
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button variant="outline" onClick={onBack} className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Admin
          </Button>
          <div className="flex items-center space-x-3 mb-2">
            <Zap className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-900">Advanced Forms System</h1>
            <Badge variant="default" className="bg-blue-600">
              Bark.com Style
            </Badge>
          </div>
          <p className="text-gray-600 text-lg">
            Sophisticated multi-step forms with conditional logic, dynamic questioning, and smart progression
          </p>
        </div>

        {/* Feature Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Zap className="w-5 h-5 text-yellow-500" />
                <span>Conditional Logic</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm space-y-2 text-gray-600">
                <li>• Dynamic show/hide questions</li>
                <li>• Rule-based form flow</li>
                <li>• Smart question branching</li>
                <li>• Real-time field updates</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Settings className="w-5 h-5 text-blue-500" />
                <span>Form Builder</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm space-y-2 text-gray-600">
                <li>• Visual form designer</li>
                <li>• Rule configuration</li>
                <li>• Multi-step organization</li>
                <li>• Real-time preview</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Eye className="w-5 h-5 text-green-500" />
                <span>User Experience</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm space-y-2 text-gray-600">
                <li>• Smart progress tracking</li>
                <li>• Auto-save functionality</li>
                <li>• Step-by-step validation</li>
                <li>• Professional data capture</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Demo Tabs */}
        <Tabs defaultValue="implementation" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="implementation">Implementation</TabsTrigger>
            <TabsTrigger value="features">Key Features</TabsTrigger>
            <TabsTrigger value="examples">Live Examples</TabsTrigger>
            <TabsTrigger value="api">API Structure</TabsTrigger>
          </TabsList>

          <TabsContent value="implementation" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Technical Implementation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-gray-100 p-4 rounded-lg">
                  <h4 className="font-medium mb-2">Core Components Created:</h4>
                  <ul className="text-sm space-y-1 text-gray-700">
                    <li>✅ <strong>FormEngine Class</strong> - Conditional logic processing</li>
                    <li>✅ <strong>AdvancedQuoteForm</strong> - Multi-step form with rules</li>
                    <li>✅ <strong>EnhancedFormBuilder</strong> - Visual form designer</li>
                    <li>✅ <strong>Enhanced Schema</strong> - Database structure for rules</li>
                    <li>✅ <strong>API Endpoints</strong> - Backend form management</li>
                    <li>✅ <strong>Storage Methods</strong> - Data persistence</li>
                  </ul>
                </div>
                
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-medium mb-2">Smart Form Features:</h4>
                  <ul className="text-sm space-y-1 text-gray-700">
                    <li>• <strong>Dynamic Progress</strong> - Real progress based on answers + steps</li>
                    <li>• <strong>Rule Engine</strong> - Show/hide/append questions conditionally</li>
                    <li>• <strong>Auto-save</strong> - Persistent form state in localStorage</li>
                    <li>• <strong>Exit Confirmation</strong> - Prevent accidental data loss</li>
                    <li>• <strong>Field Validation</strong> - Custom validation rules per field</li>
                    <li>• <strong>Postcode Validation</strong> - UK postcode pattern matching</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="features" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Conditional Logic Engine</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="p-3 border-l-4 border-blue-500 bg-blue-50">
                    <div className="font-medium">Show Question Rule</div>
                    <div className="text-sm text-gray-600">
                      IF user selects "repair roof" → THEN show "repair reasons"
                    </div>
                  </div>
                  <div className="p-3 border-l-4 border-green-500 bg-green-50">
                    <div className="font-medium">Hide Question Rule</div>
                    <div className="text-sm text-gray-600">
                      IF user selects "commercial property" → THEN hide "bedrooms"
                    </div>
                  </div>
                  <div className="p-3 border-l-4 border-purple-500 bg-purple-50">
                    <div className="font-medium">Append Question Rule</div>
                    <div className="text-sm text-gray-600">
                      IF condition met → THEN add new question to current step
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Progress Calculation</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="text-sm">
                      <strong>Smart Progress Formula:</strong>
                    </div>
                    <div className="bg-gray-100 p-3 rounded font-mono text-sm">
                      progress = (stepProgress × 60%) + (answerProgress × 40%)
                    </div>
                    <div className="text-sm text-gray-600">
                      <p><strong>Step Progress:</strong> Current step / Total steps</p>
                      <p><strong>Answer Progress:</strong> Fields completed / Total visible fields</p>
                      <p><strong>Result:</strong> Accurate progress that reflects actual completion</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="examples" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>🏗️ Bark.com Roofing Example</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">
                    Experience the exact same multi-step form flow as Bark.com with conditional questioning, 
                    smart progression, and professional data collection.
                  </p>
                  <Button 
                    onClick={() => setActiveDemo('bark-example')}
                    className="w-full"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    Try Bark.com Example
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>🔧 Form Builder</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">
                    Professional form builder with conditional rule editor, field types, 
                    validation settings, and real-time preview capabilities.
                  </p>
                  <Button 
                    onClick={() => setActiveDemo('form-builder')}
                    variant="outline"
                    className="w-full"
                  >
                    <Settings className="w-4 h-4 mr-2" />
                    Open Form Builder
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>⚡ Live Advanced Form</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">
                    Interactive demonstration of the advanced form system with 
                    conditional logic, smart progress, and auto-save functionality.
                  </p>
                  <Button 
                    onClick={() => setActiveDemo('live-form')}
                    variant="outline"
                    className="w-full"
                  >
                    <Zap className="w-4 h-4 mr-2" />
                    Experience Live Form
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>📊 Implementation Guide</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">
                    Complete technical documentation showing how to integrate 
                    the advanced form system into your existing application.
                  </p>
                  <Button 
                    variant="outline"
                    className="w-full"
                    disabled
                  >
                    <Code2 className="w-4 h-4 mr-2" />
                    View Documentation
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="api" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>API Endpoints</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="bg-gray-100 p-4 rounded-lg">
                    <div className="font-mono text-sm font-bold text-green-600">GET /api/categories/:id/advanced-form-fields</div>
                    <p className="text-sm text-gray-600 mt-1">Retrieve enhanced form fields with conditional logic</p>
                  </div>
                  <div className="bg-gray-100 p-4 rounded-lg">
                    <div className="font-mono text-sm font-bold text-blue-600">POST /api/categories/:id/advanced-form-fields</div>
                    <p className="text-sm text-gray-600 mt-1">Save form fields configuration with rules</p>
                  </div>
                  <div className="bg-gray-100 p-4 rounded-lg">
                    <div className="font-mono text-sm font-bold text-purple-600">POST /api/leads</div>
                    <p className="text-sm text-gray-600 mt-1">Submit completed form with structured data</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Enhanced Schema Structure</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm">
                  <div className="text-yellow-400">// Enhanced form field with conditional logic</div>
                  <div className="mt-2">
                    {`{
  "id": "roofing_type",
  "fieldType": "select",
  "label": "What type of roofing work?",
  "required": true,
  "options": [
    {"id": "repair-roof", "label": "Repair your roof"}
  ],
  "rules": [
    {
      "condition": "repair-roof",
      "action": "show_question", 
      "target": "repair_reasons"
    }
  ],
  "validation": {
    "customMessage": "Please select an option"
  }
}`}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}