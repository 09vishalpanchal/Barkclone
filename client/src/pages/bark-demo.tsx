import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, Zap, Play, Eye, Code2, CheckCircle, Circle } from "lucide-react";
import BarkRoofingExample from "../components/bark-roofing-example";

export default function BarkDemo() {
  const [showBarkForm, setShowBarkForm] = useState(false);
  const [currentDemo, setCurrentDemo] = useState(1);
  const [completedFeatures] = useState([
    "FormEngine with conditional logic processing",
    "AdvancedQuoteForm with multi-step progression", 
    "Enhanced form fields schema with rules support",
    "Smart progress calculation algorithm",
    "Auto-save and form state persistence",
    "Exit confirmation with progress tracking",
    "Field validation with custom messages",
    "Postcode validation for UK format",
    "API endpoints for advanced form management",
    "Storage methods for form configuration"
  ]);

  if (showBarkForm) {
    return <BarkRoofingExample onClose={() => setShowBarkForm(false)} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center">
            <div className="flex justify-center items-center space-x-3 mb-4">
              <Zap className="w-12 h-12" />
              <h1 className="text-5xl font-bold">Advanced Form System</h1>
            </div>
            <p className="text-xl mb-6 text-blue-100">
              Experience Bark.com-style multi-step forms with conditional logic, smart progression, and professional lead capture
            </p>
            <div className="flex justify-center space-x-4">
              <Button 
                size="lg"
                onClick={() => setShowBarkForm(true)}
                className="bg-white text-blue-600 hover:bg-gray-100"
              >
                <Play className="w-5 h-5 mr-2" />
                Try Live Demo
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-600"
              >
                <Code2 className="w-5 h-5 mr-2" />
                View Implementation
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12">
        {/* Implementation Status */}
        <Card className="mb-8 border-green-200 bg-green-50">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-green-800">
              <CheckCircle className="w-6 h-6" />
              <span>Implementation Complete</span>
              <Badge className="bg-green-600">100% Ready</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <Progress value={100} className="h-3" />
              <p className="text-sm text-green-700 mt-2">
                All core components implemented and ready for production use
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {completedFeatures.map((feature, index) => (
                <div key={index} className="flex items-center space-x-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <span className="text-green-800">{feature}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Key Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Zap className="w-6 h-6 text-yellow-500" />
                <span>Conditional Logic</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="p-3 border-l-4 border-yellow-400 bg-yellow-50">
                  <div className="font-medium text-sm">Dynamic Questioning</div>
                  <div className="text-xs text-gray-600">
                    Questions appear/disappear based on previous answers
                  </div>
                </div>
                <div className="p-3 border-l-4 border-blue-400 bg-blue-50">
                  <div className="font-medium text-sm">Rule Engine</div>
                  <div className="text-xs text-gray-600">
                    Show, hide, or append questions with custom conditions
                  </div>
                </div>
                <div className="p-3 border-l-4 border-green-400 bg-green-50">
                  <div className="font-medium text-sm">Smart Flow</div>
                  <div className="text-xs text-gray-600">
                    Intelligent form progression based on user input
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Eye className="w-6 h-6 text-blue-500" />
                <span>User Experience</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center space-x-2">
                  <Circle className="w-3 h-3 fill-current text-blue-500" />
                  <span>Smart progress tracking (answers + steps)</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Circle className="w-3 h-3 fill-current text-blue-500" />
                  <span>Auto-save with localStorage persistence</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Circle className="w-3 h-3 fill-current text-blue-500" />
                  <span>Exit confirmation prevents data loss</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Circle className="w-3 h-3 fill-current text-blue-500" />
                  <span>Step-by-step field validation</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Circle className="w-3 h-3 fill-current text-blue-500" />
                  <span>Professional data collection</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Code2 className="w-6 h-6 text-purple-500" />
                <span>Technical Features</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center space-x-2">
                  <Circle className="w-3 h-3 fill-current text-purple-500" />
                  <span>TypeScript form engine with rules</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Circle className="w-3 h-3 fill-current text-purple-500" />
                  <span>Enhanced database schema</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Circle className="w-3 h-3 fill-current text-purple-500" />
                  <span>RESTful API endpoints</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Circle className="w-3 h-3 fill-current text-purple-500" />
                  <span>Form builder with visual editor</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Circle className="w-3 h-3 fill-current text-purple-500" />
                  <span>Custom validation patterns</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Live Demo Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-center text-2xl">
              Experience the Bark.com Roofing Form
            </CardTitle>
            <p className="text-center text-gray-600">
              Interactive demonstration with real conditional logic and smart progression
            </p>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-100 rounded-lg p-6">
              <div className="grid grid-cols-4 gap-4 mb-6">
                <div className="text-center p-4 bg-white rounded shadow">
                  <div className="text-2xl font-bold text-blue-600">Step 1</div>
                  <div className="text-sm text-gray-600">Work Type</div>
                  <Badge variant="secondary" className="mt-2">Conditional</Badge>
                </div>
                <div className="text-center p-4 bg-white rounded shadow">
                  <div className="text-2xl font-bold text-blue-600">Step 2</div>
                  <div className="text-sm text-gray-600">Property Details</div>
                  <Badge variant="outline" className="mt-2">Hide/Show</Badge>
                </div>
                <div className="text-center p-4 bg-white rounded shadow">
                  <div className="text-2xl font-bold text-blue-600">Step 3</div>
                  <div className="text-sm text-gray-600">Roof Specs</div>
                  <Badge variant="default" className="mt-2">Multi-select</Badge>
                </div>
                <div className="text-center p-4 bg-white rounded shadow">
                  <div className="text-2xl font-bold text-blue-600">Step 4</div>
                  <div className="text-sm text-gray-600">Contact & Location</div>
                  <Badge variant="secondary" className="mt-2">Validation</Badge>
                </div>
              </div>
              
              <div className="text-center">
                <Button 
                  size="lg"
                  onClick={() => setShowBarkForm(true)}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Play className="w-5 h-5 mr-2" />
                  Start Interactive Demo
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Conditional Logic Examples */}
        <Card>
          <CardHeader>
            <CardTitle>Conditional Logic in Action</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 border-l-4 border-blue-500 bg-blue-50">
                <div className="font-medium">Rule Example 1: Repair Questions</div>
                <div className="text-sm text-gray-600 mt-1">
                  <strong>Condition:</strong> User selects "Repair your current roof"<br/>
                  <strong>Action:</strong> Show additional checkbox field "What are the reasons for repair?"<br/>
                  <strong>Options:</strong> Chimney repair, Flashing issues, Missing tiles, Water damage, etc.
                </div>
              </div>
              
              <div className="p-4 border-l-4 border-green-500 bg-green-50">
                <div className="font-medium">Rule Example 2: Commercial Property</div>
                <div className="text-sm text-gray-600 mt-1">
                  <strong>Condition:</strong> User selects "Commercial property"<br/>
                  <strong>Action:</strong> Hide "How many bedrooms?" field (not applicable)<br/>
                  <strong>Result:</strong> Cleaner form flow with relevant questions only
                </div>
              </div>
              
              <div className="p-4 border-l-4 border-purple-500 bg-purple-50">
                <div className="font-medium">Rule Example 3: Smart Progress</div>
                <div className="text-sm text-gray-600 mt-1">
                  <strong>Algorithm:</strong> (Current Step / Total Steps × 60%) + (Answered Fields / Visible Fields × 40%)<br/>
                  <strong>Result:</strong> Accurate progress that reflects actual completion status<br/>
                  <strong>Benefit:</strong> Users see meaningful progress, not just step counting
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}