import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { 
  Plus, 
  Trash2, 
  Eye, 
  EyeOff, 
  Save, 
  Settings, 
  Copy,
  ChevronDown,
  ChevronUp,
  Zap,
  MapPin,
  Type,
  Mail,
  Phone,
  FileText,
  CheckSquare,
  Circle,
  List
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

// Enhanced form field schema
const fieldSchema = z.object({
  id: z.string(),
  fieldType: z.enum(["text", "email", "phone", "textarea", "select", "checkbox", "radio", "postcode"]),
  fieldName: z.string().min(1, "Field name is required"),
  label: z.string().min(1, "Label is required"),
  labelExtra: z.string().optional(),
  placeholder: z.string().optional(),
  required: z.boolean().default(false),
  options: z.array(z.object({
    id: z.string(),
    label: z.string(),
    tags: z.array(z.string()).optional()
  })).default([]),
  stepNumber: z.number().min(1).default(1),
  orderIndex: z.number().default(0),
  isActive: z.boolean().default(true),
  isConditional: z.boolean().default(false),
  rules: z.array(z.object({
    condition: z.string(),
    action: z.enum(["show_question", "hide_question", "append_question"]),
    target: z.string(),
    value: z.string().optional()
  })).default([]),
  validation: z.object({
    minLength: z.number().optional(),
    maxLength: z.number().optional(),
    pattern: z.string().optional(),
    customMessage: z.string().optional()
  }).optional()
});

interface EnhancedFormBuilderProps {
  categoryId: string;
  categoryName: string;
  onSave: (fields: any[]) => void;
  onCancel: () => void;
}

const FIELD_TYPE_ICONS = {
  text: Type,
  email: Mail,
  phone: Phone,
  textarea: FileText,
  select: List,
  checkbox: CheckSquare,
  radio: Circle,
  postcode: MapPin
};

const FIELD_TYPE_LABELS = {
  text: "Text Input",
  email: "Email Address", 
  phone: "Phone Number",
  textarea: "Long Text",
  select: "Dropdown",
  checkbox: "Multiple Choice",
  radio: "Single Choice",
  postcode: "Postcode/Location"
};

export default function EnhancedFormBuilder({ categoryId, categoryName, onSave, onCancel }: EnhancedFormBuilderProps) {
  const [previewMode, setPreviewMode] = useState(false);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(["basic"]));
  const [currentStep, setCurrentStep] = useState(1);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Load existing form fields
  const { data: existingFields = [], isLoading } = useQuery<any[]>({
    queryKey: ["/api/categories", categoryId, "advanced-form-fields"],
    enabled: !!categoryId,
  });

  const form = useForm({
    resolver: zodResolver(z.object({
      fields: z.array(fieldSchema)
    })),
    defaultValues: {
      fields: existingFields.length > 0 ? existingFields : [
        {
          id: `field_${Date.now()}`,
          fieldType: "select",
          fieldName: "service_type",
          label: "What type of service do you need?",
          labelExtra: "",
          placeholder: "",
          required: true,
          options: [
            { id: "option1", label: "Option 1" },
            { id: "option2", label: "Option 2" }
          ],
          stepNumber: 1,
          orderIndex: 0,
          isActive: true,
          isConditional: false,
          rules: [],
          validation: {}
        }
      ]
    }
  });

  const { fields, append, remove, update, move } = useFieldArray({
    control: form.control,
    name: "fields"
  });

  // Update form when existing fields load
  useEffect(() => {
    if (existingFields.length > 0) {
      form.setValue("fields", existingFields);
    }
  }, [existingFields, form]);

  const addField = (fieldType: string) => {
    const newField = {
      id: `field_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      fieldType: fieldType as any,
      fieldName: `${fieldType}_${fields.length + 1}`,
      label: `New ${FIELD_TYPE_LABELS[fieldType as keyof typeof FIELD_TYPE_LABELS]}`,
      labelExtra: "",
      placeholder: "",
      required: false,
      options: fieldType === "select" || fieldType === "checkbox" || fieldType === "radio" 
        ? [{ id: "option1", label: "Option 1" }] 
        : [],
      stepNumber: currentStep,
      orderIndex: fields.filter(f => f.stepNumber === currentStep).length,
      isActive: true,
      isConditional: false,
      rules: [],
      validation: {}
    };
    
    append(newField);
  };

  const duplicateField = (index: number) => {
    const fieldToDuplicate = fields[index];
    const duplicated = {
      ...fieldToDuplicate,
      id: `field_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      fieldName: `${fieldToDuplicate.fieldName}_copy`,
      label: `${fieldToDuplicate.label} (Copy)`
    };
    append(duplicated);
  };

  const addOption = (fieldIndex: number) => {
    const field = fields[fieldIndex];
    const newOptions = [...(field.options || []), {
      id: `option_${Date.now()}`,
      label: `Option ${(field.options?.length || 0) + 1}`
    }];
    update(fieldIndex, { ...field, options: newOptions });
  };

  const removeOption = (fieldIndex: number, optionIndex: number) => {
    const field = fields[fieldIndex];
    const newOptions = field.options?.filter((_, i) => i !== optionIndex) || [];
    update(fieldIndex, { ...field, options: newOptions });
  };

  const addRule = (fieldIndex: number) => {
    const field = fields[fieldIndex];
    const newRules = [...(field.rules || []), {
      condition: "",
      action: "show_question" as const,
      target: "",
      value: ""
    }];
    update(fieldIndex, { ...field, rules: newRules });
  };

  const removeRule = (fieldIndex: number, ruleIndex: number) => {
    const field = fields[fieldIndex];
    const newRules = field.rules?.filter((_, i) => i !== ruleIndex) || [];
    update(fieldIndex, { ...field, rules: newRules });
  };

  const toggleSection = (section: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(section)) {
      newExpanded.delete(section);
    } else {
      newExpanded.add(section);
    }
    setExpandedSections(newExpanded);
  };

  // Save form mutation
  const saveFormMutation = useMutation({
    mutationFn: async (formData: any) => {
      return await apiRequest(`/api/categories/${categoryId}/advanced-form-fields`, "POST", formData);
    },
    onSuccess: () => {
      toast({
        title: "Form Saved Successfully",
        description: "Your advanced form configuration has been saved.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/categories", categoryId, "advanced-form-fields"] });
      onSave(form.getValues().fields);
    },
    onError: () => {
      toast({
        title: "Save Failed",
        description: "There was an error saving your form configuration.",
        variant: "destructive",
      });
    },
  });

  const handleSave = () => {
    form.handleSubmit((data) => {
      saveFormMutation.mutate(data);
    })();
  };

  // Generate preview form
  const generatePreview = () => {
    const fieldsByStep = fields.reduce((acc, field) => {
      const step = field.stepNumber || 1;
      if (!acc[step]) acc[step] = [];
      acc[step].push(field);
      return acc;
    }, {} as Record<number, any[]>);

    return Object.entries(fieldsByStep).map(([step, stepFields]) => (
      <Card key={step} className="mb-4">
        <CardHeader>
          <CardTitle className="text-lg">Step {step}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {stepFields.map((field) => {
            const Icon = FIELD_TYPE_ICONS[field.fieldType as keyof typeof FIELD_TYPE_ICONS];
            return (
              <div key={field.id} className="p-3 border rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon className="w-4 h-4 text-gray-500" />
                  <Label className="font-medium">
                    {field.label}
                    {field.required && <span className="text-red-500 ml-1">*</span>}
                  </Label>
                </div>
                {field.labelExtra && (
                  <p className="text-sm text-gray-500 mb-2">{field.labelExtra}</p>
                )}
                
                {field.fieldType === "text" || field.fieldType === "email" || field.fieldType === "phone" || field.fieldType === "postcode" ? (
                  <Input placeholder={field.placeholder} disabled />
                ) : field.fieldType === "textarea" ? (
                  <Textarea placeholder={field.placeholder} disabled />
                ) : field.fieldType === "select" ? (
                  <Select disabled>
                    <SelectTrigger>
                      <SelectValue placeholder="Select an option" />
                    </SelectTrigger>
                  </Select>
                ) : (field.fieldType === "checkbox" || field.fieldType === "radio") ? (
                  <div className="space-y-2">
                    {field.options?.map((option, i) => (
                      <div key={i} className="flex items-center space-x-2">
                        <input 
                          type={field.fieldType} 
                          disabled 
                          className="rounded"
                        />
                        <Label>{option.label}</Label>
                      </div>
                    ))}
                  </div>
                ) : null}
                
                {field.isConditional && (
                  <Badge variant="secondary" className="mt-2">
                    <Zap className="w-3 h-3 mr-1" />
                    Conditional
                  </Badge>
                )}
              </div>
            );
          })}
        </CardContent>
      </Card>
    ));
  };

  const maxStep = Math.max(...fields.map(f => f.stepNumber || 1), 1);

  if (isLoading) {
    return (
      <div className="p-8 text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-gray-600">Loading form builder...</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Enhanced Form Builder</h2>
          <p className="text-gray-600">Create advanced forms with conditional logic for {categoryName}</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button
            variant={previewMode ? "default" : "outline"}
            onClick={() => setPreviewMode(!previewMode)}
            className="flex items-center space-x-2"
          >
            {previewMode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span>{previewMode ? "Edit Mode" : "Preview"}</span>
          </Button>
          <Button onClick={handleSave} disabled={saveFormMutation.isPending}>
            <Save className="w-4 h-4 mr-2" />
            {saveFormMutation.isPending ? "Saving..." : "Save Form"}
          </Button>
          <Button variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </div>

      {previewMode ? (
        /* Preview Mode */
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Form Preview</CardTitle>
              <p className="text-sm text-gray-600">This is how your form will appear to customers</p>
            </CardHeader>
            <CardContent>
              {generatePreview()}
            </CardContent>
          </Card>
        </div>
      ) : (
        /* Edit Mode */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Field Toolbox */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Plus className="w-5 h-5" />
                  <span>Add Field</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(FIELD_TYPE_LABELS).map(([type, label]) => {
                    const Icon = FIELD_TYPE_ICONS[type as keyof typeof FIELD_TYPE_ICONS];
                    return (
                      <Button
                        key={type}
                        variant="outline"
                        onClick={() => addField(type)}
                        className="flex flex-col items-center space-y-1 h-auto py-3"
                      >
                        <Icon className="w-4 h-4" />
                        <span className="text-xs">{label}</span>
                      </Button>
                    );
                  })}
                </div>
                
                <Separator />
                
                {/* Step Controls */}
                <div className="space-y-3">
                  <Label className="text-sm font-medium">Current Step</Label>
                  <div className="flex items-center space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                      disabled={currentStep <= 1}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </Button>
                    <span className="px-3 py-1 bg-gray-100 rounded text-sm font-medium">
                      Step {currentStep}
                    </span>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setCurrentStep(currentStep + 1)}
                    >
                      <ChevronUp className="w-4 h-4" />
                    </Button>
                  </div>
                  <p className="text-xs text-gray-500">
                    Fields will be added to Step {currentStep}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Form Builder */}
          <div className="lg:col-span-2 space-y-4">
            {fields.map((field, fieldIndex) => {
              const Icon = FIELD_TYPE_ICONS[field.fieldType as keyof typeof FIELD_TYPE_ICONS];
              const sectionKey = `field_${fieldIndex}`;
              const isExpanded = expandedSections.has(sectionKey);
              
              return (
                <Card key={field.id} className="relative">
                  <Collapsible
                    open={isExpanded}
                    onOpenChange={() => toggleSection(sectionKey)}
                  >
                    <CollapsibleTrigger asChild>
                      <CardHeader className="cursor-pointer hover:bg-gray-50">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <Icon className="w-5 h-5 text-gray-600" />
                            <div>
                              <CardTitle className="text-lg">{field.label}</CardTitle>
                              <div className="flex items-center space-x-2 text-sm text-gray-500">
                                <Badge variant="outline">Step {field.stepNumber}</Badge>
                                <Badge variant={field.required ? "default" : "secondary"}>
                                  {field.required ? "Required" : "Optional"}
                                </Badge>
                                {field.isConditional && (
                                  <Badge variant="outline">
                                    <Zap className="w-3 h-3 mr-1" />
                                    Conditional
                                  </Badge>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={(e) => {
                                e.stopPropagation();
                                duplicateField(fieldIndex);
                              }}
                            >
                              <Copy className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={(e) => {
                                e.stopPropagation();
                                remove(fieldIndex);
                              }}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                            {isExpanded ? (
                              <ChevronUp className="w-4 h-4" />
                            ) : (
                              <ChevronDown className="w-4 h-4" />
                            )}
                          </div>
                        </div>
                      </CardHeader>
                    </CollapsibleTrigger>
                    
                    <CollapsibleContent>
                      <CardContent className="space-y-4">
                        {/* Basic Settings */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor={`field_${fieldIndex}_name`}>Field Name</Label>
                            <Input
                              id={`field_${fieldIndex}_name`}
                              {...form.register(`fields.${fieldIndex}.fieldName`)}
                              placeholder="field_name"
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor={`field_${fieldIndex}_type`}>Field Type</Label>
                            <Select
                              value={field.fieldType}
                              onValueChange={(value) => {
                                const updated = { ...field, fieldType: value as any };
                                update(fieldIndex, updated);
                              }}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {Object.entries(FIELD_TYPE_LABELS).map(([value, label]) => (
                                  <SelectItem key={value} value={value}>
                                    {label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor={`field_${fieldIndex}_label`}>Label</Label>
                          <Input
                            id={`field_${fieldIndex}_label`}
                            {...form.register(`fields.${fieldIndex}.label`)}
                            placeholder="What is your question?"
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor={`field_${fieldIndex}_labelExtra`}>Help Text (Optional)</Label>
                          <Input
                            id={`field_${fieldIndex}_labelExtra`}
                            {...form.register(`fields.${fieldIndex}.labelExtra`)}
                            placeholder="Additional context or instructions"
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor={`field_${fieldIndex}_placeholder`}>Placeholder</Label>
                          <Input
                            id={`field_${fieldIndex}_placeholder`}
                            {...form.register(`fields.${fieldIndex}.placeholder`)}
                            placeholder="Enter placeholder text"
                          />
                        </div>
                        
                        {/* Settings */}
                        <div className="grid grid-cols-3 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor={`field_${fieldIndex}_step`}>Step Number</Label>
                            <Input
                              id={`field_${fieldIndex}_step`}
                              type="number"
                              min="1"
                              {...form.register(`fields.${fieldIndex}.stepNumber`, { valueAsNumber: true })}
                            />
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <Switch
                              id={`field_${fieldIndex}_required`}
                              checked={field.required}
                              onCheckedChange={(checked) => {
                                const updated = { ...field, required: checked };
                                update(fieldIndex, updated);
                              }}
                            />
                            <Label htmlFor={`field_${fieldIndex}_required`}>Required</Label>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <Switch
                              id={`field_${fieldIndex}_conditional`}
                              checked={field.isConditional}
                              onCheckedChange={(checked) => {
                                const updated = { ...field, isConditional: checked };
                                update(fieldIndex, updated);
                              }}
                            />
                            <Label htmlFor={`field_${fieldIndex}_conditional`}>Conditional</Label>
                          </div>
                        </div>
                        
                        {/* Options for select/checkbox/radio fields */}
                        {(field.fieldType === "select" || field.fieldType === "checkbox" || field.fieldType === "radio") && (
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <Label>Options</Label>
                              <Button
                                size="sm"
                                onClick={() => addOption(fieldIndex)}
                                type="button"
                              >
                                <Plus className="w-4 h-4 mr-1" />
                                Add Option
                              </Button>
                            </div>
                            
                            <div className="space-y-2">
                              {field.options?.map((option, optionIndex) => (
                                <div key={optionIndex} className="flex items-center space-x-2">
                                  <Input
                                    placeholder="Option label"
                                    value={option.label}
                                    onChange={(e) => {
                                      const newOptions = [...(field.options || [])];
                                      newOptions[optionIndex] = {
                                        ...newOptions[optionIndex],
                                        label: e.target.value
                                      };
                                      update(fieldIndex, { ...field, options: newOptions });
                                    }}
                                  />
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => removeOption(fieldIndex, optionIndex)}
                                    type="button"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                        
                        {/* Conditional Rules */}
                        {field.isConditional && (
                          <div className="space-y-3 p-4 border rounded-lg bg-yellow-50">
                            <div className="flex items-center justify-between">
                              <Label className="flex items-center space-x-2">
                                <Zap className="w-4 h-4 text-yellow-600" />
                                <span>Conditional Logic Rules</span>
                              </Label>
                              <Button
                                size="sm"
                                onClick={() => addRule(fieldIndex)}
                                type="button"
                              >
                                <Plus className="w-4 h-4 mr-1" />
                                Add Rule
                              </Button>
                            </div>
                            
                            <div className="space-y-2">
                              {field.rules?.map((rule, ruleIndex) => (
                                <div key={ruleIndex} className="grid grid-cols-4 gap-2 items-end">
                                  <div className="space-y-1">
                                    <Label className="text-xs">Condition</Label>
                                    <Input
                                      placeholder="value"
                                      value={rule.condition}
                                      onChange={(e) => {
                                        const newRules = [...(field.rules || [])];
                                        newRules[ruleIndex] = { ...newRules[ruleIndex], condition: e.target.value };
                                        update(fieldIndex, { ...field, rules: newRules });
                                      }}
                                    />
                                  </div>
                                  
                                  <div className="space-y-1">
                                    <Label className="text-xs">Action</Label>
                                    <Select
                                      value={rule.action}
                                      onValueChange={(value: any) => {
                                        const newRules = [...(field.rules || [])];
                                        newRules[ruleIndex] = { ...newRules[ruleIndex], action: value };
                                        update(fieldIndex, { ...field, rules: newRules });
                                      }}
                                    >
                                      <SelectTrigger>
                                        <SelectValue />
                                      </SelectTrigger>
                                      <SelectContent>
                                        <SelectItem value="show_question">Show Field</SelectItem>
                                        <SelectItem value="hide_question">Hide Field</SelectItem>
                                        <SelectItem value="append_question">Add Field</SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </div>
                                  
                                  <div className="space-y-1">
                                    <Label className="text-xs">Target Field</Label>
                                    <Select
                                      value={rule.target}
                                      onValueChange={(value) => {
                                        const newRules = [...(field.rules || [])];
                                        newRules[ruleIndex] = { ...newRules[ruleIndex], target: value };
                                        update(fieldIndex, { ...field, rules: newRules });
                                      }}
                                    >
                                      <SelectTrigger>
                                        <SelectValue placeholder="Select field" />
                                      </SelectTrigger>
                                      <SelectContent>
                                        {fields.map((f, i) => (
                                          <SelectItem key={i} value={f.fieldName}>
                                            {f.label}
                                          </SelectItem>
                                        ))}
                                      </SelectContent>
                                    </Select>
                                  </div>
                                  
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => removeRule(fieldIndex, ruleIndex)}
                                    type="button"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </Button>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </CollapsibleContent>
                  </Collapsible>
                </Card>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}