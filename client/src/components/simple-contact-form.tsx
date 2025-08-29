import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { User, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

interface SimpleContactFormProps {
  categoryId: string;
  categoryName: string;
  onClose: () => void;
  onComplete?: (leadId: string) => void;
}

// Simple contact form validation schema
const contactSchema = z.object({
  name: z.string().min(1, "Full name is required"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(1, "Phone number is required"),
  location: z.string().min(1, "Location is required")
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function SimpleContactForm({ categoryId, categoryName, onClose, onComplete }: SimpleContactFormProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      location: ""
    }
  });

  // Submit lead mutation
  const submitLead = useMutation({
    mutationFn: async (data: ContactFormData) => {
      const leadData = {
        categoryId,
        customerName: data.name,
        customerEmail: data.email,
        customerPhone: data.phone,
        location: data.location,
        formData: {
          service: categoryName,
          ...data
        }
      };
      
      return await apiRequest('/api/leads', {
        method: 'POST',
        body: JSON.stringify(leadData),
      });
    },
    onSuccess: (data) => {
      toast({
        title: "Request Submitted!",
        description: "We'll connect you with qualified professionals shortly.",
      });
      
      // Invalidate leads cache to refresh admin panel
      queryClient.invalidateQueries({ queryKey: ['/api/admin/contact-leads'] });
      
      onComplete?.(data.id);
      reset();
    },
    onError: (error) => {
      console.error("Failed to submit lead:", error);
      toast({
        title: "Submission Failed",
        description: "Please try again. If the problem persists, contact support.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    await submitLead.mutateAsync(data);
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-xl font-semibold mb-2">Contact Information</h3>
        <p className="text-gray-600">Tell us how to reach you for your {categoryName} project</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="space-y-4">
          <div>
            <Label htmlFor="name" className="flex items-center space-x-2 text-sm font-medium text-gray-700">
              <User className="w-4 h-4" />
              <span>Full Name *</span>
            </Label>
            <Input
              id="name"
              {...register("name")}
              placeholder="Enter your full name"
              className="mt-2"
              data-testid="input-name"
            />
            {errors.name && (
              <p className="text-sm text-red-600 mt-1">{errors.name.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="email" className="flex items-center space-x-2 text-sm font-medium text-gray-700">
              <Mail className="w-4 h-4" />
              <span>Email Address *</span>
            </Label>
            <Input
              id="email"
              type="email"
              {...register("email")}
              placeholder="Enter your email"
              className="mt-2"
              data-testid="input-email"
            />
            {errors.email && (
              <p className="text-sm text-red-600 mt-1">{errors.email.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="phone" className="flex items-center space-x-2 text-sm font-medium text-gray-700">
              <Phone className="w-4 h-4" />
              <span>Phone Number *</span>
            </Label>
            <Input
              id="phone"
              {...register("phone")}
              placeholder="Enter your phone number"
              className="mt-2"
              data-testid="input-phone"
            />
            {errors.phone && (
              <p className="text-sm text-red-600 mt-1">{errors.phone.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="location" className="flex items-center space-x-2 text-sm font-medium text-gray-700">
              <MapPin className="w-4 h-4" />
              <span>Location *</span>
            </Label>
            <Input
              id="location"
              {...register("location")}
              placeholder="Enter your location or postcode"
              className="mt-2"
              data-testid="input-location"
            />
            {errors.location && (
              <p className="text-sm text-red-600 mt-1">{errors.location.message}</p>
            )}
          </div>
        </div>

        <div className="flex space-x-3">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            className="flex-1"
            data-testid="button-cancel"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 bg-primary hover:bg-primary/90"
            data-testid="button-submit"
          >
            {isSubmitting ? "Submitting..." : "Get Free Quotes"}
          </Button>
        </div>
      </form>
    </div>
  );
}