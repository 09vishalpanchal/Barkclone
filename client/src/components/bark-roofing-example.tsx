import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ChevronLeft, ChevronRight } from "lucide-react";
import AdvancedQuoteForm from "./advanced-quote-form";

interface BarkRoofingExampleProps {
  onClose: () => void;
}

// Sample Bark.com roofing form data structure
const BARK_ROOFING_DATA = {
  categoryId: "roofing-sample",
  categoryName: "Roofing Installation or Replacement",
  fields: [
    {
      id: "roofing_type",
      fieldType: "select",
      fieldName: "roofing_type",
      label: "What type of roofing work do you need doing?",
      labelExtra: "",
      placeholder: "",
      required: true,
      options: [
        { id: "install-new-roof", label: "Install a completely new roof", tags: [] },
        { id: "repair-roof", label: "Repair your current roof", tags: [] },
        { id: "as-recommended", label: "As recommended by the pro", tags: [] },
        { id: "other", label: "Other", tags: [] }
      ],
      stepNumber: 1,
      orderIndex: 0,
      isActive: true,
      isConditional: false,
      rules: [
        {
          condition: "repair-roof",
          action: "append_question",
          target: "repair_reasons"
        }
      ]
    },
    {
      id: "repair_reasons",
      fieldType: "checkbox",
      fieldName: "repair_reasons",
      label: "What are the reason(s) for the roof repair?",
      labelExtra: "",
      placeholder: "",
      required: true,
      options: [
        { id: "chimney-repair", label: "Chimney repair", tags: [] },
        { id: "flashing-issues", label: "Flashing issues", tags: [] },
        { id: "missing-damaged-tiles", label: "Missing/damaged tiles", tags: [] },
        { id: "rotted-wood", label: "Rotted wood", tags: [] },
        { id: "water-damage-leaks", label: "Water damage/leaks", tags: [] },
        { id: "other", label: "Other", tags: [] }
      ],
      stepNumber: 1,
      orderIndex: 1,
      isActive: true,
      isConditional: true,
      rules: []
    },
    {
      id: "property_situation",
      fieldType: "select",
      fieldName: "property_situation",
      label: "Which of these best describes your situation?",
      labelExtra: "",
      placeholder: "",
      required: true,
      options: [
        { id: "i-own-property", label: "I own the property", tags: [] },
        { id: "i-am-buying", label: "I am buying the property", tags: [] },
        { id: "i-am-renting", label: "I am renting the property", tags: [] },
        { id: "other", label: "Other", tags: [] }
      ],
      stepNumber: 2,
      orderIndex: 0,
      isActive: true,
      isConditional: false,
      rules: []
    },
    {
      id: "property_type",
      fieldType: "select",
      fieldName: "property_type",
      label: "Which type of property is this for?",
      labelExtra: "",
      placeholder: "",
      required: true,
      options: [
        { id: "bungalow", label: "Bungalow", tags: [] },
        { id: "terraced", label: "Terraced", tags: [] },
        { id: "semi-detached", label: "Semi-detached", tags: [] },
        { id: "detached", label: "Detached", tags: [] },
        { id: "flat-apartment", label: "Flat or Apartment", tags: [] },
        { id: "mobile-home", label: "Mobile Home", tags: [] },
        { id: "commercial-property", label: "Commercial property", tags: [] },
        { id: "other", label: "Other", tags: [] }
      ],
      stepNumber: 2,
      orderIndex: 1,
      isActive: true,
      isConditional: false,
      rules: [
        {
          condition: "commercial-property",
          action: "hide_question",
          target: "bedrooms"
        }
      ]
    },
    {
      id: "bedrooms",
      fieldType: "select",
      fieldName: "bedrooms",
      label: "How many bedrooms does the property have?",
      labelExtra: "",
      placeholder: "",
      required: true,
      options: [
        { id: "1-bedroom", label: "1 bedroom", tags: [] },
        { id: "2-bedrooms", label: "2 bedrooms", tags: [] },
        { id: "3-bedrooms", label: "3 bedrooms", tags: [] },
        { id: "4-bedrooms", label: "4 bedrooms", tags: [] },
        { id: "5-or-more", label: "5 or more bedrooms", tags: [] },
        { id: "other", label: "Other", tags: [] }
      ],
      stepNumber: 2,
      orderIndex: 2,
      isActive: true,
      isConditional: false,
      rules: []
    },
    {
      id: "roof_structures",
      fieldType: "checkbox",
      fieldName: "roof_structures",
      label: "Which structures will be on the roof?",
      labelExtra: "",
      placeholder: "",
      required: true,
      options: [
        { id: "none", label: "None", tags: [] },
        { id: "chimney", label: "Chimney", tags: [] },
        { id: "pipes", label: "Pipes", tags: [] },
        { id: "satellite-dishes", label: "Satellite dishes, antennas", tags: [] },
        { id: "skylights", label: "Skylights", tags: [] },
        { id: "solar-panels", label: "Solar panels", tags: [] },
        { id: "vents", label: "Vents", tags: [] },
        { id: "windows", label: "Windows", tags: [] },
        { id: "other", label: "Other", tags: [] }
      ],
      stepNumber: 3,
      orderIndex: 0,
      isActive: true,
      isConditional: false,
      rules: []
    },
    {
      id: "roof_height",
      fieldType: "select",
      fieldName: "roof_height",
      label: "How high up is the roof?",
      labelExtra: "",
      placeholder: "",
      required: true,
      options: [
        { id: "1-storey", label: "Single level building", tags: [] },
        { id: "2-storeys", label: "2 storeys", tags: [] },
        { id: "3-storeys", label: "3 storeys", tags: [] },
        { id: "high-rise", label: "High rise", tags: [] },
        { id: "other", label: "Other", tags: [] }
      ],
      stepNumber: 3,
      orderIndex: 1,
      isActive: true,
      isConditional: false,
      rules: []
    },
    {
      id: "hiring_decision",
      fieldType: "select",
      fieldName: "hiring_decision",
      label: "How likely are you to make a hiring decision?",
      labelExtra: "",
      placeholder: "",
      required: true,
      options: [
        { id: "ready-now", label: "I'm ready to hire now", tags: [] },
        { id: "definitely-hire", label: "I'm definitely going to hire someone", tags: [] },
        { id: "likely-hire", label: "I'm likely to hire someone", tags: [] },
        { id: "possibly-hire", label: "I will possibly hire someone", tags: [] },
        { id: "planning-research", label: "I'm planning and researching", tags: [] },
        { id: "other", label: "Other", tags: [] }
      ],
      stepNumber: 4,
      orderIndex: 0,
      isActive: true,
      isConditional: false,
      rules: []
    },
    {
      id: "location",
      fieldType: "postcode",
      fieldName: "location",
      label: "Where do you need the Roofer?",
      labelExtra: "The postcode or town for the address where you want the Roofer.",
      placeholder: "Enter postcode or location",
      required: true,
      options: [],
      stepNumber: 4,
      orderIndex: 1,
      isActive: true,
      isConditional: false,
      rules: [],
      validation: {
        pattern: "^[A-Z]{1,2}[0-9]{1,2}[A-Z]?\\s?[0-9][A-Z]{2}$",
        customMessage: "Please enter a valid UK postcode"
      }
    }
  ]
};

export default function BarkRoofingExample({ onClose }: BarkRoofingExampleProps) {
  const [showAdvancedForm, setShowAdvancedForm] = useState(false);

  if (showAdvancedForm) {
    return (
      <AdvancedQuoteForm
        categoryId={BARK_ROOFING_DATA.categoryId}
        categoryName={BARK_ROOFING_DATA.categoryName}
        onClose={onClose}
        onComplete={(leadId) => {
          console.log("Form completed with lead ID:", leadId);
          onClose();
        }}
      />
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Header */}
      <div className="mb-6 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Bark.com Style Advanced Form System
        </h2>
        <p className="text-gray-600">
          Experience the sophisticated multi-step form with conditional logic, just like Bark.com
        </p>
      </div>

      {/* Demo Overview */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <span>🏗️ Roofing Form Demo</span>
            <Badge variant="outline">Advanced Features</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="font-medium text-gray-900">✨ Advanced Features:</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Conditional Logic - Questions appear based on answers</li>
                <li>• Smart Progress Tracking - Real progress calculation</li>
                <li>• Auto-save Progress - Resume where you left off</li>
                <li>• Step-by-step Validation - Field-level error handling</li>
                <li>• Professional Data Collection - Structured lead capture</li>
              </ul>
            </div>
            
            <div className="space-y-2">
              <h4 className="font-medium text-gray-900">🎯 Bark.com Features:</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Dynamic Question Branching</li>
                <li>• Rule-based Form Flow</li>
                <li>• Professional Form Builder</li>
                <li>• Multi-step User Experience</li>
                <li>• Smart Form Engine</li>
              </ul>
            </div>
          </div>
          
          {/* Form Structure Preview */}
          <div className="border rounded-lg p-4 bg-gray-50">
            <h4 className="font-medium mb-3">Form Structure Preview:</h4>
            <div className="grid grid-cols-4 gap-2">
              <div className="text-center p-3 bg-white rounded border">
                <div className="text-lg font-bold text-blue-600">Step 1</div>
                <div className="text-xs text-gray-600">Work Type</div>
                <Badge variant="secondary" className="mt-1 text-xs">
                  Conditional
                </Badge>
              </div>
              <div className="text-center p-3 bg-white rounded border">
                <div className="text-lg font-bold text-blue-600">Step 2</div>
                <div className="text-xs text-gray-600">Property Details</div>
                <Badge variant="outline" className="mt-1 text-xs">
                  Smart Hide/Show
                </Badge>
              </div>
              <div className="text-center p-3 bg-white rounded border">
                <div className="text-lg font-bold text-blue-600">Step 3</div>
                <div className="text-xs text-gray-600">Roof Specs</div>
                <Badge variant="default" className="mt-1 text-xs">
                  Multi-select
                </Badge>
              </div>
              <div className="text-center p-3 bg-white rounded border">
                <div className="text-lg font-bold text-blue-600">Step 4</div>
                <div className="text-xs text-gray-600">Timeline & Location</div>
                <Badge variant="secondary" className="mt-1 text-xs">
                  Postcode Validation
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Conditional Logic Example */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>⚡ Conditional Logic Example</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="p-3 border-l-4 border-blue-500 bg-blue-50">
              <div className="font-medium">Rule 1: Repair Questions</div>
              <div className="text-sm text-gray-600">
                IF user selects "Repair your current roof" 
                → THEN show "What are the reasons for roof repair?" with checkboxes
              </div>
            </div>
            
            <div className="p-3 border-l-4 border-green-500 bg-green-50">
              <div className="font-medium">Rule 2: Commercial Property</div>
              <div className="text-sm text-gray-600">
                IF user selects "Commercial property" 
                → THEN hide "How many bedrooms?" question (not relevant)
              </div>
            </div>
            
            <div className="p-3 border-l-4 border-purple-500 bg-purple-50">
              <div className="font-medium">Rule 3: Postcode Validation</div>
              <div className="text-sm text-gray-600">
                Location field has UK postcode validation with custom error messages
                → Regex pattern validation for proper format
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex justify-center space-x-4">
        <Button
          onClick={() => setShowAdvancedForm(true)}
          size="lg"
          className="flex items-center space-x-2"
        >
          <span>Experience Advanced Form</span>
          <ChevronRight className="w-4 h-4" />
        </Button>
        
        <Button
          variant="outline"
          onClick={onClose}
          size="lg"
        >
          Close Demo
        </Button>
      </div>

      {/* Technical Implementation Note */}
      <Card className="mt-6 border-yellow-200 bg-yellow-50">
        <CardContent className="pt-4">
          <div className="flex items-start space-x-2">
            <div className="text-yellow-600">💡</div>
            <div>
              <h4 className="font-medium text-yellow-800">Implementation Ready</h4>
              <p className="text-sm text-yellow-700">
                This form system includes the FormEngine class for conditional logic processing, 
                smart progress calculation, auto-save functionality, and professional data collection - 
                all the features you need for a Bark.com-style platform.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}