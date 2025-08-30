import React, { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { useForm } from "react-hook-form";
import { RichTextEditor } from "@/components/rich-text-editor";
import { ObjectUploader } from "@/components/ObjectUploader";
import { 
  Plus, Edit, Trash2, MapPin, Settings, ArrowLeft, ChevronRight, 
  BarChart3, User, LogOut, Lock, Home, Menu, X, FileText, ChevronDown, ChevronUp,
  Users, Bell, CreditCard, Filter, TrendingUp, Clock, MessageSquare, Mail, Smartphone,
  ArrowUpDown, ArrowUp, ArrowDown, Search, Eye, UserCheck, Star, Building, Upload, Download
} from "lucide-react";
import type { 
  ServiceCategory, 
  Country, 
  City, 
  Locality
} from "@shared/schema";

type ViewState = 
  | { type: 'dashboard' }
  | { type: 'countries' }
  | { type: 'cities'; countryId: string; countryName: string }
  | { type: 'localities'; cityId: string; cityName: string }
  | { type: 'parent-categories' }
  | { type: 'child-categories'; parentId: string; parentName: string }
  | { type: 'contact-leads' }
  | { type: 'businesses' }
  | { type: 'reviews' }
  | { type: 'site-settings' }
  | { type: 'notification-settings' }
  | { type: 'payment-settings' };

const sidebarItems = [
  { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
  { id: 'locations', label: 'Locations', icon: MapPin },
  { id: 'categories', label: 'Categories', icon: Settings },
  { id: 'businesses', label: 'Businesses', icon: Building },
  { id: 'contact-leads', label: 'Contact Leads', icon: MessageSquare },
  { id: 'reviews', label: 'Reviews', icon: Star },
  { 
    id: 'settings', 
    label: 'Settings', 
    icon: Settings,
    isDropdown: true,
    children: [
      { id: 'site-settings', label: 'Site Settings', icon: Settings },
      { id: 'notification-settings', label: 'Notification Settings', icon: Settings },
      { id: 'payment-settings', label: 'Payment Settings', icon: Settings }
    ]
  },
];

export default function AdminFinal() {
  const [viewState, setViewState] = useState<ViewState>({ type: 'dashboard' });
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  // Shared state for all lead management sections
  const [contactLeadSearchTerm, setContactLeadSearchTerm] = useState("");
  const [contactLeadStatusFilter, setContactLeadStatusFilter] = useState("all");
  const [selectedContactLead, setSelectedContactLead] = useState<any>(null);
  
  // Reviews state
  const [reviewSearchTerm, setReviewSearchTerm] = useState("");
  const [reviewStatusFilter, setReviewStatusFilter] = useState("all");
  const [selectedReview, setSelectedReview] = useState<any>(null);
  const [showAddReviewDialog, setShowAddReviewDialog] = useState(false);
  const [editingReview, setEditingReview] = useState<any>(null);
  
  // Business management state
  const [showAddBusinessDialog, setShowAddBusinessDialog] = useState(false);
  const [showImportDialog, setShowImportDialog] = useState(false);
  const [importFile, setImportFile] = useState<File | null>(null);
  const [importProgress, setImportProgress] = useState(0);
  const [isImporting, setIsImporting] = useState(false);
  const [editingBusiness, setEditingBusiness] = useState<any>(null);
  


  
  // Location search state
  const [locationSearchTerm, setLocationSearchTerm] = useState('');
  const [locationSearchResults, setLocationSearchResults] = useState<any[]>([]);

  // Category search state
  const [categorySearchTerm, setCategorySearchTerm] = useState('');
  const [categorySearchResults, setCategorySearchResults] = useState<any[]>([]);
  
  // Local filter states
  const [cityFilterTerm, setCityFilterTerm] = useState('');
  const [localityFilterTerm, setLocalityFilterTerm] = useState('');
  const [subcategoryFilterTerm, setSubcategoryFilterTerm] = useState('');

  // Search locations function
  const searchLocations = async (term: string) => {
    try {
      const response = await fetch(`/api/admin/locations/search?q=${encodeURIComponent(term)}`);
      const results = await response.json();
      setLocationSearchResults(results);
    } catch (error) {
      console.error('Error searching locations:', error);
      setLocationSearchResults([]);
    }
  };

  // Search categories function
  const searchCategories = async (term: string) => {
    try {
      const response = await fetch(`/api/admin/categories/search?q=${encodeURIComponent(term)}`);
      const results = await response.json();
      setCategorySearchResults(results);
    } catch (error) {
      console.error('Error searching categories:', error);
      setCategorySearchResults([]);
    }
  };

  // Clear filters when changing views
  useEffect(() => {
    setCityFilterTerm('');
    setLocalityFilterTerm('');
    setSubcategoryFilterTerm('');
  }, [viewState.type]);


  const [expandedDropdown, setExpandedDropdown] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState<'date' | 'name' | 'category'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch data
  const { data: countries = [] } = useQuery<Country[]>({
    queryKey: ["/api/admin/countries"],
  });

  const { data: cities = [] } = useQuery<City[]>({
    queryKey: ["/api/admin/cities"],
  });

  const { data: localities = [] } = useQuery<Locality[]>({
    queryKey: ["/api/admin/localities"],
  });

  const { data: categories = [] } = useQuery<ServiceCategory[]>({
    queryKey: ["/api/categories"],
  });



  const { data: reviews = [] } = useQuery({
    queryKey: ["/api/admin/reviews"],
  });



  const { data: contactLeads = [] } = useQuery({
    queryKey: ["/api/admin/contact-leads"],
  });

  const { data: businesses = [] } = useQuery<any[]>({
    queryKey: ["/api/admin/businesses"],
  });



  // Business mutations
  const saveBusinessMutation = useMutation({
    mutationFn: async (businessData: any) => {
      if (businessData.id) {
        return apiRequest("PUT", `/api/admin/businesses/${businessData.id}`, businessData);
      } else {
        return apiRequest("POST", "/api/admin/businesses", businessData);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/businesses"] });
      setShowAddBusinessDialog(false);
      setEditingBusiness(null);
      toast({
        title: "Success",
        description: "Business saved successfully",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: `Failed to save business: ${error.message}`,
        variant: "destructive",
      });
    },
  });

  const deleteBusinessMutation = useMutation({
    mutationFn: async (businessId: string) => {
      return apiRequest("DELETE", `/api/admin/businesses/${businessId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/businesses"] });
      toast({
        title: "Success",
        description: "Business deleted successfully",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: `Failed to delete business: ${error.message}`,
        variant: "destructive",
      });
    },
  });

  // CSV Import functionality
  const downloadSampleCSV = () => {
    const sampleData = `name,businessSummary,yearOfEstablishment,numberOfEmployees,gstin,modeOfPayment,isClaimed,isApprovedByAdmin,isFeaturedBusiness,email,contactNumber,whatsappNumber,address,postcode,cityName,localityName,categories
Tech Solutions Ltd,Professional web development and IT services,2020,15,29ABCDE1234F1Z5,"Cash,Credit Card,Online",true,true,false,contact@techsolutions.com,+91-9876543210,+91-9876543210,"123 Tech Park Street","560001","Bangalore","Koramangala","Web Development,Software Development"
Home Cleaning Services,Professional residential cleaning services,2018,8,29FGHIJ5678K9L0,"Cash,UPI",true,true,true,info@homeclean.com,+91-8765432109,+91-8765432109,"456 Service Lane","400001","Mumbai","Andheri","House Cleaning,Deep Cleaning"
Digital Marketing Agency,SEO and social media marketing experts,2021,12,29MNOPQ1234R5S6,"Credit Card,Bank Transfer",false,false,false,hello@digitalagency.com,+91-7654321098,+91-7654321098,"789 Marketing Hub","110001","Delhi","Connaught Place","Digital Marketing,SEO Services"`;

    const blob = new Blob([sampleData], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'business_import_sample.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  const handleCSVImport = async () => {
    if (!importFile) {
      toast({
        title: "Error",
        description: "Please select a CSV file to import",
        variant: "destructive"
      });
      return;
    }

    setIsImporting(true);
    setImportProgress(0);

    try {
      const text = await importFile.text();
      const lines = text.split('\n').filter(line => line.trim());
      const headers = lines[0].split(',').map(h => h.trim());
      
      const businesses = [];
      for (let i = 1; i < lines.length; i++) {
        const values = lines[i].split(',').map(v => v.trim().replace(/^"|"$/g, ''));
        const business: any = {};
        
        headers.forEach((header, index) => {
          const value = values[index] || '';
          
          switch (header) {
            case 'yearOfEstablishment':
            case 'numberOfEmployees':
              business[header] = value ? parseInt(value) : null;
              break;
            case 'isClaimed':
            case 'isApprovedByAdmin':
            case 'isFeaturedBusiness':
              business[header] = value.toLowerCase() === 'true';
              break;
            case 'categories':
              business.categoryNames = value ? value.split(',').map(s => s.trim()) : [];
              break;
            case 'email':
            case 'contactNumber':
            case 'whatsappNumber':
            case 'address':
            case 'postcode':
            case 'cityName':
            case 'localityName':
              if (!business.contactData) business.contactData = {};
              business.contactData[header] = value;
              break;
            default:
              business[header] = value;
          }
        });

        businesses.push(business);
      }

      let successCount = 0;
      let errorCount = 0;

      for (let i = 0; i < businesses.length; i++) {
        try {
          const business = businesses[i];
          
          let categoryIds = [];
          if (business.categoryNames?.length > 0) {
            categoryIds = business.categoryNames
              .map((name: string) => {
                const category = categories.find(c => c.name.toLowerCase() === name.toLowerCase());
                return category?.id;
              })
              .filter(Boolean);
          }

          let cityId = null;
          let localityId = null;
          
          if (business.contactData?.cityName) {
            const city = cities.find(c => c.name.toLowerCase() === business.contactData.cityName.toLowerCase());
            cityId = city?.id || null;
          }
          
          if (business.contactData?.localityName && cityId) {
            const locality = localities.find(l => 
              l.name.toLowerCase() === business.contactData.localityName.toLowerCase() && 
              l.cityId === cityId
            );
            localityId = locality?.id || null;
          }

          const businessData = {
            name: business.name,
            businessSummary: business.businessSummary || '',
            yearOfEstablishment: business.yearOfEstablishment,
            numberOfEmployees: business.numberOfEmployees,
            gstin: business.gstin || '',
            modeOfPayment: business.modeOfPayment ? business.modeOfPayment.split(',').map((s: string) => s.trim()) : [],
            isClaimed: business.isClaimed || false,
            isApprovedByAdmin: business.isApprovedByAdmin || false,
            isFeaturedBusiness: business.isFeaturedBusiness || false,
            categories: categoryIds,
            contacts: business.contactData ? [{
              email: business.contactData.email || '',
              contactNumber: business.contactData.contactNumber || '',
              whatsappNumber: business.contactData.whatsappNumber || '',
              address: business.contactData.address || '',
              postcode: business.contactData.postcode || '',
              cityId,
              localityId,
              isPrimary: true
            }] : []
          };

          await apiRequest("POST", "/api/admin/businesses", businessData);
          successCount++;
        } catch (error) {
          errorCount++;
        }

        setImportProgress(Math.round(((i + 1) / businesses.length) * 100));
      }

      await queryClient.invalidateQueries({ queryKey: ["/api/admin/businesses"] });

      toast({
        title: "Import Complete",
        description: `Successfully imported ${successCount} businesses. ${errorCount} errors.`,
        variant: successCount > 0 ? "default" : "destructive"
      });

      setShowImportDialog(false);
      setImportFile(null);

    } catch (error) {
      toast({
        title: "Import Failed",
        description: error instanceof Error ? error.message : "Unknown error occurred",
        variant: "destructive"
      });
    } finally {
      setIsImporting(false);
      setImportProgress(0);
    }
  };

  // Reviews mutations
  const { mutate: saveReviewMutation } = useMutation({
    mutationFn: async (review: any) => {
      if (review.id) {
        return apiRequest(`/api/admin/reviews/${review.id}`, "PUT", review);
      } else {
        return apiRequest("/api/admin/reviews", "POST", review);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/reviews"] });
      setShowAddReviewDialog(false);
      setEditingReview(null);
      toast({
        title: "Success",
        description: "Review saved successfully",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to save review",
        variant: "destructive",
      });
    },
  });

  const { mutate: deleteReviewMutation } = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest(`/api/admin/reviews/${id}`, "DELETE");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/reviews"] });
      toast({
        title: "Success",
        description: "Review deleted successfully",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to delete review",
        variant: "destructive",
      });
    },
  });

  // Mutations (same as before)
  const createCountryMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("POST", "/api/admin/countries", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/countries"] });
      toast({ title: "Country added successfully" });
      setShowAddDialog(false);
    },
  });

  const updateCountryMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      return await apiRequest("PUT", `/api/admin/countries/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/countries"] });
      toast({ title: "Country updated successfully" });
      setEditingItem(null);
    },
  });

  const deleteCountryMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("DELETE", `/api/admin/countries/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/countries"] });
      toast({ title: "Country deleted successfully" });
    },
  });

  const createCityMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("POST", "/api/admin/cities", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/cities"] });
      toast({ title: "City added successfully" });
      setShowAddDialog(false);
    },
  });

  const updateCityMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      return await apiRequest("PUT", `/api/admin/cities/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/cities"] });
      toast({ title: "City updated successfully" });
      setEditingItem(null);
    },
  });

  const deleteCityMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("DELETE", `/api/admin/cities/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/cities"] });
      toast({ title: "City deleted successfully" });
    },
  });

  const createLocalityMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("POST", "/api/admin/localities", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/localities"] });
      toast({ title: "Locality added successfully" });
      setShowAddDialog(false);
    },
  });

  const createCategoryMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("POST", "/api/admin/categories", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/categories"] });
      toast({ title: "Category added successfully" });
      setShowAddDialog(false);
    },
  });

  const updateCategoryMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      return await apiRequest("PUT", `/api/admin/categories/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/categories"] });
      toast({ title: "Category updated successfully" });
      setEditingItem(null);
    },
  });

  const deleteCategoryMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("DELETE", `/api/admin/categories/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/categories"] });
      toast({ title: "Category deleted successfully" });
    },
  });

  // Handle operations
  const handleSave = (data: any) => {
    if (editingItem) {
      // Update existing
      switch (viewState.type) {
        case 'countries':
          updateCountryMutation.mutate({ id: editingItem.id, data });
          break;
        case 'cities':
          updateCityMutation.mutate({ id: editingItem.id, data });
          break;
        case 'parent-categories':
        case 'child-categories':
          updateCategoryMutation.mutate({ id: editingItem.id, data });
          break;
      }
    } else {
      // Create new
      switch (viewState.type) {
        case 'countries':
          createCountryMutation.mutate(data);
          break;
        case 'cities':
          createCityMutation.mutate({ ...data, countryId: viewState.countryId });
          break;
        case 'localities':
          createLocalityMutation.mutate({ ...data, cityId: viewState.cityId });
          break;
        case 'parent-categories':
          createCategoryMutation.mutate({ ...data, parentId: null, level: 1 });
          break;
        case 'child-categories':
          createCategoryMutation.mutate({ ...data, parentId: viewState.parentId, level: 2 });
          break;
      }
    }
  };

  const handleDelete = (id: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return;
    
    switch (viewState.type) {
      case 'countries':
        deleteCountryMutation.mutate(id);
        break;
      case 'cities':
        deleteCityMutation.mutate(id);
        break;
      case 'parent-categories':
      case 'child-categories':
        deleteCategoryMutation.mutate(id);
        break;
      case 'businesses':
        deleteBusinessMutation.mutate(id);
        break;
    }
  };



  const handleMenuClick = (menuId: string) => {
    switch (menuId) {
      case 'dashboard':
        setViewState({ type: 'dashboard' });
        break;
      case 'locations':
        setViewState({ type: 'countries' });
        break;
      case 'categories':
        setViewState({ type: 'parent-categories' });
        break;
      case 'contact-leads':
        setViewState({ type: 'contact-leads' });
        break;
      case 'businesses':
        setViewState({ type: 'businesses' });
        break;
      case 'reviews':
        setViewState({ type: 'reviews' });
        break;
      case 'site-settings':
        setViewState({ type: 'site-settings' });
        break;
      case 'notification-settings':
        setViewState({ type: 'notification-settings' });
        break;
      case 'payment-settings':
        setViewState({ type: 'payment-settings' });
        break;
    }
  };









  // Render Admin Header
  const renderAdminHeader = () => (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="hover:bg-gray-100"
            title={sidebarOpen ? 'Hide Sidebar' : 'Show Sidebar'}
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
          
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">B</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">BarkClone Admin</h1>
              <p className="text-xs text-gray-500">Management Dashboard</p>
            </div>
          </div>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                <User className="w-4 h-4" />
              </div>
              <span className="hidden md:block">Admin User</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem>
              <User className="w-4 h-4 mr-2" />
              Edit Profile
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Lock className="w-4 h-4 mr-2" />
              Change Password
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-red-600">
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );

  // Render Sidebar
  const renderSidebar = () => (
    <div className={`bg-gray-900 text-white transition-all duration-300 ${
      sidebarOpen ? 'w-64' : 'w-16'
    } flex-shrink-0`}>
      <div className={`${sidebarOpen ? 'p-6' : 'p-3'} transition-all duration-300`}>
        <nav className="space-y-2">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            const isActive = 
              (item.id === 'dashboard' && viewState.type === 'dashboard') ||
              (item.id === 'locations' && ['countries', 'cities', 'localities'].includes(viewState.type)) ||
              (item.id === 'categories' && ['parent-categories', 'child-categories'].includes(viewState.type)) ||
              (item.id === 'contact-leads' && viewState.type === 'contact-leads') ||
              (item.id === 'businesses' && viewState.type === 'businesses') ||
              (item.id === 'reviews' && viewState.type === 'reviews') ||
              (item.id === 'settings' && ['site-settings', 'notification-settings', 'payment-settings'].includes(viewState.type));
            
            if (item.isDropdown) {
              return (
                <div key={item.id}>
                  <button
                    onClick={() => setExpandedDropdown(expandedDropdown === item.id ? null : item.id)}
                    className={`w-full flex items-center ${sidebarOpen ? 'px-3' : 'px-2 justify-center'} py-3 text-left rounded-lg transition-colors ${
                      isActive
                        ? "bg-purple-600 text-white"
                        : "text-gray-300 hover:bg-gray-800 hover:text-white"
                    }`}
                    data-testid={`nav-${item.id}`}
                    title={!sidebarOpen ? item.label : ''}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    {sidebarOpen && (
                      <>
                        <span className="ml-3 flex-1">{item.label}</span>
                        <ChevronDown className={`w-4 h-4 transition-transform ${
                          expandedDropdown === item.id ? 'rotate-180' : ''
                        }`} />
                      </>
                    )}
                  </button>
                  
                  {sidebarOpen && expandedDropdown === item.id && item.children && (
                    <div className="ml-6 mt-1 space-y-1">
                      {item.children.map((child) => {
                        const ChildIcon = child.icon;
                        const childIsActive = viewState.type === child.id;
                        
                        return (
                          <button
                            key={child.id}
                            onClick={() => handleMenuClick(child.id)}
                            className={`w-full flex items-center px-3 py-2 text-left rounded-lg transition-colors text-sm ${
                              childIsActive
                                ? "bg-purple-600 text-white"
                                : "text-gray-400 hover:bg-gray-800 hover:text-white"
                            }`}
                            data-testid={`nav-${child.id}`}
                          >
                            <ChildIcon className="w-4 h-4 flex-shrink-0" />
                            <span className="ml-2">{child.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }

            if (item.isExternal && item.href) {
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`w-full flex items-center ${sidebarOpen ? 'px-3' : 'px-2 justify-center'} py-3 text-left rounded-lg transition-colors text-gray-300 hover:bg-gray-800 hover:text-white`}
                  data-testid={`nav-${item.id}`}
                  title={!sidebarOpen ? item.label : ''}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  {sidebarOpen && <span className="ml-3">{item.label}</span>}
                </a>
              );
            }

            return (
              <button
                key={item.id}
                onClick={() => handleMenuClick(item.id)}
                className={`w-full flex items-center ${sidebarOpen ? 'px-3' : 'px-2 justify-center'} py-3 text-left rounded-lg transition-colors ${
                  isActive
                    ? "bg-purple-600 text-white"
                    : "text-gray-300 hover:bg-gray-800 hover:text-white"
                }`}
                data-testid={`nav-${item.id}`}
                title={!sidebarOpen ? item.label : ''}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {sidebarOpen && <span className="ml-3">{item.label}</span>}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );

  // Render Dashboard
  const renderDashboard = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <Button variant="outline" onClick={() => window.location.href = '/'}>
          <Home className="w-4 h-4 mr-2" />
          View Site
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Countries</CardTitle>
            <MapPin className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{countries.length}</div>
            <p className="text-xs text-gray-500 mt-1">Active markets</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Cities</CardTitle>
            <MapPin className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{cities.length}</div>
            <p className="text-xs text-gray-500 mt-1">Service locations</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Categories</CardTitle>
            <Settings className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{categories.length}</div>
            <p className="text-xs text-gray-500 mt-1">Service types</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Localities</CardTitle>
            <MapPin className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{localities.length}</div>
            <p className="text-xs text-gray-500 mt-1">Local areas</p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="cursor-pointer hover:shadow-lg transition-shadow" 
              onClick={() => setViewState({ type: 'countries' })}>
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <MapPin className="w-5 h-5 mr-3 text-blue-600" />
              Manage Locations
              <ChevronRight className="w-4 h-4 ml-auto" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">Add and manage countries, cities, and localities</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow" 
              onClick={() => setViewState({ type: 'parent-categories' })}>
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <Settings className="w-5 h-5 mr-3 text-purple-600" />
              Manage Categories
              <ChevronRight className="w-4 h-4 ml-auto" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">Organize service categories and subcategories</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <BarChart3 className="w-5 h-5 mr-3 text-green-600" />
              View Analytics
              <ChevronRight className="w-4 h-4 ml-auto" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">Monitor platform performance and usage</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  // Render Countries (same as before but with breadcrumb)
  const renderCountries = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-2">
            <button onClick={() => setViewState({ type: 'dashboard' })} className="hover:text-purple-600">
              Dashboard
            </button>
            <span>/</span>
            <span className="text-gray-900">Locations</span>
          </nav>
          <h1 className="text-2xl font-bold text-gray-900">Countries</h1>
        </div>
        <Button onClick={() => setShowAddDialog(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Country
        </Button>
      </div>

      {/* Global Location Search */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Search className="w-5 h-5 mr-2" />
            Global Location Search
          </CardTitle>
          <p className="text-sm text-gray-600">Search for any city or locality across all countries</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Search className="w-4 h-4 text-gray-500" />
              <Input
                placeholder="Search cities and localities..."
                value={locationSearchTerm}
                onChange={(e) => {
                  setLocationSearchTerm(e.target.value);
                  if (e.target.value.length >= 2) {
                    searchLocations(e.target.value);
                  } else {
                    setLocationSearchResults([]);
                  }
                }}
                className="flex-1"
              />
            </div>
            {locationSearchResults.length > 0 && (
              <div className="border rounded-lg divide-y max-h-80 overflow-y-auto">
                {locationSearchResults.map((result) => (
                  <div
                    key={`${result.type}-${result.id}`}
                    className="p-3 hover:bg-gray-50 cursor-pointer"
                    onClick={() => {
                      if (result.type === 'city') {
                        // Find the country ID for the city
                        const city = cities.find(c => c.id === result.id);
                        if (city) {
                          setViewState({ type: 'cities', countryId: city.countryId, countryName: result.country });
                        }
                      } else {
                        // Navigate to locality's city view
                        const city = cities.find(c => c.name === result.cityName);
                        if (city) {
                          setViewState({ type: 'localities', cityId: city.id, cityName: city.name });
                        }
                      }
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900">{result.name}</p>
                        <p className="text-sm text-gray-500">{result.location}</p>
                      </div>
                      <Badge variant={result.type === 'city' ? 'default' : 'secondary'}>
                        {result.type === 'city' ? 'City' : 'Locality'}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {locationSearchTerm.length >= 2 && locationSearchResults.length === 0 && (
              <p className="text-sm text-gray-500 py-4 text-center">No locations found matching "{locationSearchTerm}"</p>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          <Table key={`countries-${countries.length}-${countries.map(c => c.id).join('-')}`}>
            <TableHeader>
              <TableRow>
                <TableHead>Country Name</TableHead>
                <TableHead>Code</TableHead>
                <TableHead>Cities</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {countries.length > 0 && countries.map((country) => {
                const cityCount = cities.filter(city => city.countryId === country.id).length;
                return (
                  <TableRow key={country.id}>
                    <TableCell className="font-medium">{country.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{country.code.toUpperCase()}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                        {cityCount} {cityCount === 1 ? 'city' : 'cities'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={country.isActive ? "default" : "secondary"}>
                        {country.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => setViewState({ type: 'cities', countryId: country.id, countryName: country.name })}
                      >
                        Manage Cities
                      </Button>
                      <Button 
                        size="sm" 
                        variant="ghost"
                        onClick={() => setEditingItem(country)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="ghost"
                        onClick={() => handleDelete(country.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );

  // Similar render functions for cities, localities, categories (with breadcrumbs)
  const renderCities = () => {
    const countryId = viewState.type === 'cities' ? viewState.countryId : '';
    const countryName = viewState.type === 'cities' ? viewState.countryName : '';
    const allCountryCities = cities.filter(city => city.countryId === countryId);
    const countryCities = allCountryCities.filter(city => 
      city.name.toLowerCase().includes(cityFilterTerm.toLowerCase()) ||
      city.slug.toLowerCase().includes(cityFilterTerm.toLowerCase())
    );

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-2">
              <button onClick={() => setViewState({ type: 'dashboard' })} className="hover:text-purple-600">
                Dashboard
              </button>
              <span>/</span>
              <button onClick={() => setViewState({ type: 'countries' })} className="hover:text-purple-600">
                Countries
              </button>
              <span>/</span>
              <span className="text-gray-900">Cities in {countryName}</span>
            </nav>
            <h1 className="text-2xl font-bold text-gray-900">Cities in {countryName}</h1>
          </div>
          <Button onClick={() => setShowAddDialog(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add City
          </Button>
        </div>

        {/* City Filter */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <Search className="w-4 h-4 text-gray-500" />
              <Input
                placeholder="Filter cities by name or slug..."
                value={cityFilterTerm}
                onChange={(e) => setCityFilterTerm(e.target.value)}
                className="max-w-sm"
              />
              {cityFilterTerm && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setCityFilterTerm('')}
                >
                  <X className="w-4 h-4" />
                </Button>
              )}
              <span className="text-sm text-gray-500">
                {countryCities.length} of {allCountryCities.length} cities
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-0">
            <Table key={`cities-${countryCities.length}-${countryCities.map(c => c.id).join('-')}`}>
              <TableHeader>
                <TableRow>
                  <TableHead>City Name</TableHead>
                  <TableHead>Slug</TableHead>
                  <TableHead>Localities</TableHead>
                  <TableHead>Popular</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {countryCities.length > 0 && countryCities.map((city) => {
                  const localityCount = localities.filter(locality => locality.cityId === city.id).length;
                  return (
                    <TableRow key={city.id}>
                      <TableCell className="font-medium">{city.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{city.slug}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="bg-green-100 text-green-800">
                          {localityCount} {localityCount === 1 ? 'locality' : 'localities'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={city.isPopular ? "default" : "outline"} className={city.isPopular ? "bg-yellow-100 text-yellow-800" : ""}>
                          {city.isPopular ? "Popular" : "Standard"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={city.isActive ? "default" : "secondary"}>
                          {city.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => setViewState({ type: 'localities', cityId: city.id, cityName: city.name })}
                          >
                            Manage Localities
                          </Button>
                          <Button 
                            size="sm" 
                            variant="ghost"
                            onClick={() => setEditingItem(city)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="ghost"
                            onClick={() => handleDelete(city.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderParentCategories = () => {
    const parentCategories = categories.filter(c => !c.parentId);

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-2">
              <button onClick={() => setViewState({ type: 'dashboard' })} className="hover:text-purple-600">
                Dashboard
              </button>
              <span>/</span>
              <span className="text-gray-900">Categories</span>
            </nav>
            <h1 className="text-2xl font-bold text-gray-900">Parent Categories</h1>
          </div>
          <Button onClick={() => setShowAddDialog(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Parent Category
          </Button>
        </div>

        {/* Global Category Search */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Search className="w-5 h-5 mr-2" />
              Global Category Search
            </CardTitle>
            <p className="text-sm text-gray-600">Search for any category or subcategory across all categories</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Search className="w-4 h-4 text-gray-500" />
                <Input
                  placeholder="Search categories and subcategories..."
                  value={categorySearchTerm}
                  onChange={(e) => {
                    setCategorySearchTerm(e.target.value);
                    if (e.target.value.length >= 2) {
                      searchCategories(e.target.value);
                    } else {
                      setCategorySearchResults([]);
                    }
                  }}
                  className="flex-1"
                />
              </div>
              {categorySearchResults.length > 0 && (
                <div className="border rounded-lg divide-y max-h-80 overflow-y-auto">
                  {categorySearchResults.map((result) => (
                    <div
                      key={`${result.type}-${result.id}`}
                      className="p-3 hover:bg-gray-50 cursor-pointer"
                      onClick={() => {
                        if (result.type === 'parent') {
                          setViewState({ type: 'parent-categories' });
                        } else {
                          // Navigate to subcategory's parent view
                          setViewState({ type: 'child-categories', parentId: result.parentId, parentName: result.parentName });
                        }
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900">{result.name}</p>
                          <p className="text-sm text-gray-500">{result.location}</p>
                          {result.description && (
                            <p className="text-xs text-gray-400 mt-1 truncate max-w-md">{result.description}</p>
                          )}
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant={result.type === 'parent' ? 'default' : 'secondary'}>
                            {result.type === 'parent' ? 'Parent' : 'Subcategory'}
                          </Badge>
                          {result.type === 'parent' && result.childCount > 0 && (
                            <Badge variant="outline" className="text-xs">
                              {result.childCount} sub{result.childCount === 1 ? '' : 's'}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {categorySearchTerm.length >= 2 && categorySearchResults.length === 0 && (
                <p className="text-sm text-gray-500 py-4 text-center">No categories found matching "{categorySearchTerm}"</p>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-0">
            <Table key={`parent-categories-${parentCategories.length}-${parentCategories.map(c => c.id).join('-')}`}>
              <TableHeader>
                <TableRow>
                  <TableHead>Category Name</TableHead>
                  <TableHead>Slug</TableHead>
                  <TableHead>Subcategories</TableHead>
                  <TableHead>Sort Order</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {parentCategories.length > 0 && parentCategories.map((category) => {
                  const childCount = categories.filter(c => c.parentId === category.id).length;
                  return (
                    <TableRow key={category.id}>
                      <TableCell className="font-medium">{category.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{category.slug}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="bg-purple-100 text-purple-800">
                          {childCount} {childCount === 1 ? 'subcategory' : 'subcategories'}
                        </Badge>
                      </TableCell>
                      <TableCell>{category.sortOrder}</TableCell>
                      <TableCell>
                        <Badge variant={category.isActive ? "default" : "secondary"}>
                          {category.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => setViewState({ type: 'child-categories', parentId: category.id, parentName: category.name })}
                        >
                          Manage Children
                        </Button>
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={() => setEditingItem(category)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={() => handleDelete(category.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderChildCategories = () => {
    if (viewState.type !== 'child-categories') return null;
    const allChildCategories = categories.filter(c => c.parentId === viewState.parentId);
    const childCategories = allChildCategories.filter(category => 
      category.name.toLowerCase().includes(subcategoryFilterTerm.toLowerCase()) ||
      category.slug.toLowerCase().includes(subcategoryFilterTerm.toLowerCase())
    );

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-2">
              <button onClick={() => setViewState({ type: 'dashboard' })} className="hover:text-purple-600">
                Dashboard
              </button>
              <span>/</span>
              <button onClick={() => setViewState({ type: 'parent-categories' })} className="hover:text-purple-600">
                Categories
              </button>
              <span>/</span>
              <span className="text-gray-900">{viewState.parentName} - Child Categories</span>
            </nav>
            <h1 className="text-2xl font-bold text-gray-900">Child Categories</h1>
            <p className="text-gray-600">Managing subcategories for: {viewState.parentName}</p>
          </div>
          <Button onClick={() => setShowAddDialog(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Child Category
          </Button>
        </div>

        {/* Subcategory Filter */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <Search className="w-4 h-4 text-gray-500" />
              <Input
                placeholder="Filter subcategories by name or slug..."
                value={subcategoryFilterTerm}
                onChange={(e) => setSubcategoryFilterTerm(e.target.value)}
                className="max-w-sm"
              />
              {subcategoryFilterTerm && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSubcategoryFilterTerm('')}
                >
                  <X className="w-4 h-4" />
                </Button>
              )}
              <span className="text-sm text-gray-500">
                {childCategories.length} of {allChildCategories.length} subcategories
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-0">
            <Table key={`child-categories-${childCategories.length}-${childCategories.map(c => c.id).join('-')}`}>
              <TableHeader>
                <TableRow>
                  <TableHead>Category Name</TableHead>
                  <TableHead>Slug</TableHead>
                  <TableHead>Sort Order</TableHead>
                  <TableHead>Popular</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {childCategories.length > 0 && childCategories.map((category) => (
                  <TableRow key={category.id}>
                    <TableCell className="font-medium">{category.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{category.slug}</Badge>
                    </TableCell>
                    <TableCell>{category.sortOrder}</TableCell>
                    <TableCell>
                      <Badge variant={category.isPopular ? "default" : "outline"} className={category.isPopular ? "bg-yellow-100 text-yellow-800 border-yellow-300" : ""}>
                        {category.isPopular ? "Popular" : "Regular"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={category.isActive ? "default" : "secondary"}>
                        {category.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={() => setEditingItem(category)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={() => handleDelete(category.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  };











  const renderContactLeads = () => {
    const filteredContactLeads = contactLeads.filter((lead: any) => {
      const matchesSearch = lead.name?.toLowerCase().includes(contactLeadSearchTerm.toLowerCase()) ||
                           lead.email?.toLowerCase().includes(contactLeadSearchTerm.toLowerCase()) ||
                           lead.subject?.toLowerCase().includes(contactLeadSearchTerm.toLowerCase());
      const matchesStatus = contactLeadStatusFilter === "all" || lead.status === contactLeadStatusFilter;
      return matchesSearch && matchesStatus;
    });

    const unreadCount = contactLeads.filter((lead: any) => lead.status === "unread").length;
    const repliedCount = contactLeads.filter((lead: any) => lead.status === "replied").length;

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Contact Leads Management</h1>
            <p className="text-gray-600">Manage contact form submissions and inquiries</p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <MessageSquare className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Messages</p>
                  <p className="text-2xl font-bold text-gray-900">{contactLeads.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-orange-100 rounded-lg">
                  <Mail className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Unread</p>
                  <p className="text-2xl font-bold text-gray-900">{unreadCount}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Replied</p>
                  <p className="text-2xl font-bold text-gray-900">{repliedCount}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Clock className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Today</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {contactLeads.filter((lead: any) => {
                      const today = new Date().toDateString();
                      return new Date(lead.createdAt).toDateString() === today;
                    }).length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Contact Messages ({filteredContactLeads.length})</CardTitle>
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <Search className="w-4 h-4 text-gray-500" />
                  <Input
                    placeholder="Search messages..."
                    value={contactLeadSearchTerm}
                    onChange={(e) => setContactLeadSearchTerm(e.target.value)}
                    className="w-64"
                  />
                </div>
                <Select value={contactLeadStatusFilter} onValueChange={setContactLeadStatusFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="unread">Unread</SelectItem>
                    <SelectItem value="read">Read</SelectItem>
                    <SelectItem value="replied">Replied</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {filteredContactLeads.length === 0 ? (
              <div className="p-8 text-center">
                <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No contact messages yet</h3>
                <p className="text-gray-500">Contact form submissions will appear here</p>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Contact</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead>Message</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredContactLeads.map((lead: any) => (
                    <TableRow key={lead.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium text-gray-900">{lead.name}</p>
                          <p className="text-sm text-gray-500">{lead.email}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <p className="font-medium">{lead.subject}</p>
                      </TableCell>
                      <TableCell>
                        <p className="text-sm text-gray-600 truncate max-w-xs">
                          {lead.message}
                        </p>
                      </TableCell>
                      <TableCell>
                        <p className="text-sm text-gray-500">
                          {new Date(lead.createdAt).toLocaleDateString()}
                        </p>
                      </TableCell>
                      <TableCell>
                        <Badge 
                          className={
                            lead.status === "unread" ? "bg-orange-100 text-orange-800" :
                            lead.status === "replied" ? "bg-green-100 text-green-800" :
                            "bg-blue-100 text-blue-800"
                          }
                        >
                          {lead.status || "unread"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setSelectedContactLead(lead)}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        {/* Contact Lead Details Dialog */}
        <Dialog open={!!selectedContactLead} onOpenChange={() => setSelectedContactLead(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Contact Message Details</DialogTitle>
            </DialogHeader>
            {selectedContactLead && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Name</Label>
                    <p className="font-medium">{selectedContactLead.name}</p>
                  </div>
                  <div>
                    <Label>Email</Label>
                    <p className="font-medium">{selectedContactLead.email}</p>
                  </div>
                  <div>
                    <Label>Phone</Label>
                    <p className="font-medium">{selectedContactLead.phone || "Not provided"}</p>
                  </div>
                  <div>
                    <Label>Date Submitted</Label>
                    <p className="font-medium">
                      {new Date(selectedContactLead.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>
                
                <div>
                  <Label>Subject</Label>
                  <p className="font-medium mt-1">{selectedContactLead.subject}</p>
                </div>
                
                <div>
                  <Label>Message</Label>
                  <div className="bg-gray-50 p-4 rounded-lg mt-1">
                    <p className="text-gray-700">{selectedContactLead.message}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 pt-4 border-t">
                  <Label>Status</Label>
                  <Select 
                    value={selectedContactLead.status || "unread"} 
                    onValueChange={(value) => {
                      // Here you could add API call to update status
                      console.log("Update status to:", value);
                    }}
                  >
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="unread">Unread</SelectItem>
                      <SelectItem value="read">Read</SelectItem>
                      <SelectItem value="replied">Replied</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    );
  };

  const renderReviews = () => {
    const filteredReviews = (reviews || []).filter((review: any) => {
      const matchesSearch = review.customerName?.toLowerCase().includes(reviewSearchTerm.toLowerCase()) ||
                           review.serviceName?.toLowerCase().includes(reviewSearchTerm.toLowerCase());
      const matchesStatus = reviewStatusFilter === "all" || 
                           (reviewStatusFilter === "active" && review.isActive) ||
                           (reviewStatusFilter === "inactive" && !review.isActive);
      return matchesSearch && matchesStatus;
    });

    const activeCount = (reviews || []).filter((review: any) => review.isActive).length;
    const avgRating = (reviews || []).length > 0 ? 
      ((reviews || []).reduce((sum: number, review: any) => sum + review.rating, 0) / (reviews || []).length).toFixed(1) : "0";

    const renderStars = (rating: number) => {
      return Array.from({ length: 5 }, (_, i) => (
        <Star 
          key={i} 
          className={`w-4 h-4 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
        />
      ));
    };

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Reviews Management</h1>
            <p className="text-gray-600">Manage customer testimonials and ratings</p>
          </div>
          <Button 
            onClick={() => {
              setEditingReview(null);
              setShowAddReviewDialog(true);
            }}
            data-testid="button-add-review"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Review
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Star className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Reviews</p>
                  <p className="text-2xl font-bold text-gray-900" data-testid="text-total-reviews">
                    {(reviews || []).length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <UserCheck className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Active Reviews</p>
                  <p className="text-2xl font-bold text-gray-900" data-testid="text-active-reviews">
                    {activeCount}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-yellow-100 rounded-lg">
                  <BarChart3 className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Average Rating</p>
                  <p className="text-2xl font-bold text-gray-900" data-testid="text-avg-rating">
                    {avgRating}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Home className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Home Page</p>
                  <p className="text-2xl font-bold text-gray-900" data-testid="text-home-reviews">
                    {(reviews || []).filter((r: any) => r.position === 'home').length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Reviews ({filteredReviews.length})</CardTitle>
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <Search className="w-4 h-4 text-gray-500" />
                  <Input
                    placeholder="Search reviews..."
                    value={reviewSearchTerm}
                    onChange={(e) => setReviewSearchTerm(e.target.value)}
                    className="w-64"
                    data-testid="input-search-reviews"
                  />
                </div>
                <Select value={reviewStatusFilter} onValueChange={setReviewStatusFilter}>
                  <SelectTrigger className="w-48" data-testid="select-status-filter">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {filteredReviews.length === 0 ? (
              <div className="p-8 text-center">
                <Star className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No reviews yet</h3>
                <p className="text-gray-500">Add customer testimonials to showcase your services</p>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Customer</TableHead>
                    <TableHead>Rating</TableHead>
                    <TableHead>Country</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredReviews.map((review: any) => {
                    const reviewCountry = countries.find(c => c.id === review.countryId);
                    const reviewCategory = review.categoryIds && review.categoryIds.length > 0 
                      ? categories.find(c => c.id === review.categoryIds[0])
                      : null;
                    
                    return (
                      <TableRow key={review.id} data-testid={`row-review-${review.id}`}>
                        <TableCell>
                          <p className="font-medium text-gray-900">{review.customerName}</p>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-1">
                            {renderStars(review.rating)}
                            <span className="ml-2 text-sm font-medium">{review.rating}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <p className="text-sm text-gray-600">
                            {reviewCountry ? reviewCountry.name : 'No Country'}
                          </p>
                        </TableCell>
                        <TableCell>
                          <p className="text-sm text-gray-600">
                            {reviewCategory ? reviewCategory.name : 'No Category'}
                          </p>
                        </TableCell>

                        <TableCell>
                          <Badge 
                            className={review.isActive ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}
                          >
                            {review.isActive ? "Active" : "Inactive"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => {
                                setEditingReview(review);
                                setShowAddReviewDialog(true);
                              }}
                              data-testid={`button-edit-${review.id}`}
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => {
                                if (confirm('Are you sure you want to delete this review?')) {
                                  deleteReviewMutation(review.id);
                                }
                              }}
                              data-testid={`button-delete-${review.id}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        {/* Add/Edit Review Dialog */}
        <Dialog open={showAddReviewDialog} onOpenChange={setShowAddReviewDialog}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{editingReview ? 'Edit Review' : 'Add New Review'}</DialogTitle>
            </DialogHeader>
            <SimpleReviewForm
              review={editingReview}
              onSave={(data) => saveReviewMutation(data)}
              onCancel={() => {
                setShowAddReviewDialog(false);
                setEditingReview(null);
              }}
              countries={countries}
              categories={categories}
            />
          </DialogContent>
        </Dialog>
      </div>
    );
  };

  const renderSiteSettings = () => (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Site Settings</h1>
        <p className="text-gray-600">Manage frontend common settings</p>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>General Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="site-name">Site Name</Label>
              <Input id="site-name" defaultValue="BarkClone" />
            </div>
            <div>
              <Label htmlFor="site-tagline">Site Tagline</Label>
              <Input id="site-tagline" defaultValue="Find Local Professionals" />
            </div>
          </div>
          <div>
            <Label htmlFor="site-description">Site Description</Label>
            <Textarea id="site-description" rows={3} defaultValue="Connect with trusted local professionals for all your service needs." />
          </div>
          <Button>Save Settings</Button>
        </CardContent>
      </Card>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Notification Settings</h1>
        <p className="text-gray-600">Configure SMTP and WhatsApp settings</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Mail className="w-5 h-5 mr-2" />
              SMTP Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="smtp-host">SMTP Host</Label>
              <Input id="smtp-host" placeholder="smtp.gmail.com" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="smtp-port">Port</Label>
                <Input id="smtp-port" placeholder="587" />
              </div>
              <div>
                <Label htmlFor="smtp-encryption">Encryption</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select encryption" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="tls">TLS</SelectItem>
                    <SelectItem value="ssl">SSL</SelectItem>
                    <SelectItem value="none">None</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label htmlFor="smtp-username">Username</Label>
              <Input id="smtp-username" placeholder="your-email@gmail.com" />
            </div>
            <div>
              <Label htmlFor="smtp-password">Password</Label>
              <Input id="smtp-password" type="password" placeholder="App Password" />
            </div>
            <Button className="w-full">Save SMTP Settings</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Smartphone className="w-5 h-5 mr-2" />
              WhatsApp Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="whatsapp-api-key">API Key</Label>
              <Input id="whatsapp-api-key" placeholder="Your WhatsApp API Key" />
            </div>
            <div>
              <Label htmlFor="whatsapp-instance-id">Instance ID</Label>
              <Input id="whatsapp-instance-id" placeholder="Instance ID" />
            </div>
            <div>
              <Label htmlFor="whatsapp-access-token">Access Token</Label>
              <Input id="whatsapp-access-token" placeholder="Access Token" />
            </div>
            <div className="flex items-center space-x-2">
              <Switch id="whatsapp-enabled" />
              <Label htmlFor="whatsapp-enabled">Enable WhatsApp Notifications</Label>
            </div>
            <Button className="w-full">Save WhatsApp Settings</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderPaymentSettings = () => (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Payment Settings</h1>
        <p className="text-gray-600">Configure Razorpay payment gateway</p>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <CreditCard className="w-5 h-5 mr-2" />
            Razorpay Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="razorpay-key-id">Key ID</Label>
              <Input id="razorpay-key-id" placeholder="rzp_test_xxxxxx" />
            </div>
            <div>
              <Label htmlFor="razorpay-key-secret">Key Secret</Label>
              <Input id="razorpay-key-secret" type="password" placeholder="Your secret key" />
            </div>
          </div>
          <div>
            <Label htmlFor="razorpay-webhook-secret">Webhook Secret</Label>
            <Input id="razorpay-webhook-secret" type="password" placeholder="Webhook secret" />
          </div>
          <div className="flex items-center space-x-2">
            <Switch id="test-mode" defaultChecked />
            <Label htmlFor="test-mode">Test Mode</Label>
          </div>
          <div className="p-4 bg-blue-50 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2">Webhook URL</h4>
            <p className="text-sm text-blue-700">https://yourdomain.com/api/razorpay/webhook</p>
          </div>
          <Button className="w-full">Save Payment Settings</Button>
        </CardContent>
      </Card>
    </div>
  );

  const renderLocalities = () => {
    const cityId = viewState.type === 'localities' ? viewState.cityId : '';
    const cityName = viewState.type === 'localities' ? viewState.cityName : '';
    const allCityLocalities = localities.filter(locality => locality.cityId === cityId);
    const cityLocalities = allCityLocalities.filter(locality => 
      locality.name.toLowerCase().includes(localityFilterTerm.toLowerCase()) ||
      locality.slug.toLowerCase().includes(localityFilterTerm.toLowerCase())
    );

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-2">
              <button onClick={() => setViewState({ type: 'dashboard' })} className="hover:text-purple-600">
                Dashboard
              </button>
              <span>/</span>
              <button onClick={() => setViewState({ type: 'countries' })} className="hover:text-purple-600">
                Countries
              </button>
              <span>/</span>
              <button onClick={() => setViewState({ type: 'cities', countryId: '', countryName: '' })} className="hover:text-purple-600">
                Cities
              </button>
              <span>/</span>
              <span className="text-gray-900">Localities in {cityName}</span>
            </nav>
            <h1 className="text-2xl font-bold text-gray-900">Localities in {cityName}</h1>
          </div>
          <Button onClick={() => setShowAddDialog(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Locality
          </Button>
        </div>

        {/* Locality Filter */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <Search className="w-4 h-4 text-gray-500" />
              <Input
                placeholder="Filter localities by name or slug..."
                value={localityFilterTerm}
                onChange={(e) => setLocalityFilterTerm(e.target.value)}
                className="max-w-sm"
              />
              {localityFilterTerm && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setLocalityFilterTerm('')}
                >
                  <X className="w-4 h-4" />
                </Button>
              )}
              <span className="text-sm text-gray-500">
                {cityLocalities.length} of {allCityLocalities.length} localities
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-0">
            <Table key={`localities-${cityLocalities.length}-${cityLocalities.map(l => l.id).join('-')}`}>
              <TableHeader>
                <TableRow>
                  <TableHead>Locality Name</TableHead>
                  <TableHead>Slug</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {cityLocalities.length > 0 && cityLocalities.map((locality) => (
                  <TableRow key={locality.id}>
                    <TableCell className="font-medium">{locality.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{locality.slug}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={locality.isActive ? "default" : "secondary"}>
                        {locality.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={() => setEditingItem(locality)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={() => handleDelete(locality.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  };

  // Lead Edit Form Component
  const LeadEditForm = ({ lead, onSave, onCancel }: { 
    lead: any; 
    onSave: (lead: any) => void; 
    onCancel: () => void; 
  }) => {
    const [formData, setFormData] = useState({
      customerName: lead.customerName || '',
      customerEmail: lead.customerEmail || '',
      customerPhone: lead.customerPhone || '',
      location: lead.location || '',
      status: lead.status || 'new',
      priority: lead.priority || 'medium',
      notes: lead.notes || ''
    });

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      onSave({
        ...lead,
        ...formData
      });
    };

    return (
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="customerName">Customer Name</Label>
            <Input
              id="customerName"
              value={formData.customerName}
              onChange={(e) => setFormData(prev => ({ ...prev, customerName: e.target.value }))}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="customerEmail">Email</Label>
            <Input
              id="customerEmail"
              type="email"
              value={formData.customerEmail}
              onChange={(e) => setFormData(prev => ({ ...prev, customerEmail: e.target.value }))}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="customerPhone">Phone</Label>
            <Input
              id="customerPhone"
              value={formData.customerPhone}
              onChange={(e) => setFormData(prev => ({ ...prev, customerPhone: e.target.value }))}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              value={formData.location}
              onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select value={formData.status} onValueChange={(value) => setFormData(prev => ({ ...prev, status: value }))}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="contacted">Contacted</SelectItem>
                <SelectItem value="in_progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="priority">Priority</Label>
            <Select value={formData.priority} onValueChange={(value) => setFormData(prev => ({ ...prev, priority: value }))}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="urgent">Urgent</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="notes">Notes</Label>
          <Textarea
            id="notes"
            value={formData.notes}
            onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
            rows={3}
            placeholder="Add any notes about this lead..."
          />
        </div>

        <div className="flex justify-end space-x-3">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit">
            Save Changes
          </Button>
        </div>
      </form>
    );
  };

  // Business management render function
  const renderBusinesses = () => {
    const filteredBusinesses = businesses.filter(business => 
      business.name.toLowerCase().includes(reviewSearchTerm.toLowerCase())
    );

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Business Management</h1>
            <p className="text-gray-600">Manage service provider businesses and their details</p>
          </div>
          <div className="flex space-x-2">
            <Button onClick={() => setShowAddBusinessDialog(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add Business
            </Button>
            <Button variant="outline" onClick={() => setShowImportDialog(true)}>
              <Upload className="w-4 h-4 mr-2" />
              Import CSV
            </Button>
            <Button variant="outline" onClick={() => downloadSampleCSV()}>
              <Download className="w-4 h-4 mr-2" />
              Sample CSV
            </Button>
          </div>
        </div>

        {/* Search and Filter Bar */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search businesses..."
                    value={reviewSearchTerm}
                    onChange={(e) => setReviewSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <Select value={reviewStatusFilter} onValueChange={setReviewStatusFilter}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Businesses</SelectItem>
                  <SelectItem value="approved">Approved</SelectItem>
                  <SelectItem value="pending">Pending Approval</SelectItem>
                  <SelectItem value="claimed">Claimed</SelectItem>
                  <SelectItem value="featured">Featured</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Business List */}
        <Card>
          <CardHeader>
            <CardTitle>Businesses ({filteredBusinesses.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Business Name</TableHead>
                  <TableHead>Categories</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Claimed</TableHead>
                  <TableHead>Featured</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBusinesses.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                      No businesses found. Add your first business to get started.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredBusinesses.map((business) => (
                    <TableRow key={business.id}>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          {business.profilePicUrl && (
                            <img 
                              src={business.profilePicUrl} 
                              alt={business.name}
                              className="w-8 h-8 rounded-full object-cover"
                            />
                          )}
                          <div>
                            <div className="font-medium">{business.name}</div>
                            <div className="text-sm text-gray-500">{business.gstin}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm text-gray-600">
                          {business.categories?.length || 0} categories
                          {business.categories?.length > 0 && (
                            <div className="mt-1">
                              {business.categories.slice(0, 2).map((cat: any) => (
                                <Badge key={cat.id} variant="outline" className="mr-1 text-xs">
                                  {cat.category?.name || 'Unknown'}
                                </Badge>
                              ))}
                              {business.categories.length > 2 && (
                                <span className="text-xs text-gray-500">+{business.categories.length - 2} more</span>
                              )}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={business.isApprovedByAdmin ? "default" : "secondary"}>
                          {business.isApprovedByAdmin ? "Approved" : "Pending"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={business.isClaimed ? "default" : "outline"}>
                          {business.isClaimed ? "Yes" : "No"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={business.isFeaturedBusiness ? "default" : "outline"}>
                          {business.isFeaturedBusiness ? "Yes" : "No"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-gray-600">
                        {new Date(business.createdAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button 
                            size="sm" 
                            variant="ghost"
                            onClick={async () => {
                              try {
                                const response = await apiRequest("GET", `/api/admin/businesses/${business.id}`);
                                const completeBusiness = await response.json();
                                setEditingBusiness(completeBusiness);
                                setShowAddBusinessDialog(true);
                              } catch (error) {
                                console.error('Error fetching business:', error);
                                toast({ 
                                  title: "Error", 
                                  description: "Failed to load business details",
                                  variant: "destructive" 
                                });
                              }
                            }}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="ghost"
                            onClick={() => {
                              if (confirm('Are you sure you want to delete this business?')) {
                                deleteBusinessMutation.mutate(business.id);
                              }
                            }}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderContent = () => {
    switch (viewState.type) {
      case 'dashboard':
        return renderDashboard();
      case 'countries':
        return renderCountries();
      case 'cities':
        return renderCities();
      case 'localities':
        return renderLocalities();
      case 'parent-categories':
        return renderParentCategories();
      case 'child-categories':
        return renderChildCategories();
      case 'contact-leads':
        return renderContactLeads();
      case 'businesses':
        return renderBusinesses();
      case 'reviews':
        return renderReviews();
      case 'site-settings':
        return renderSiteSettings();
      case 'notification-settings':
        return renderNotificationSettings();
      case 'payment-settings':
        return renderPaymentSettings();
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="h-screen bg-gray-100 flex flex-col">
      {/* Admin Header */}
      {renderAdminHeader()}
      
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        {renderSidebar()}
        
        {/* Main Content */}
        <div className="flex-1 overflow-auto bg-gray-50">
          <div className={`transition-all duration-300 ${sidebarOpen ? 'p-8' : 'p-4 md:p-8'}`}>
            {renderContent()}
          </div>
        </div>
      </div>



      {/* Add/Edit Dialog */}
      <Dialog open={showAddDialog || !!editingItem} onOpenChange={() => {
        setShowAddDialog(false);
        setEditingItem(null);
      }}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingItem ? 'Edit' : 'Add New'} {
                viewState.type === 'countries' ? 'Country' :
                viewState.type === 'cities' ? 'City' :
                viewState.type === 'localities' ? 'Locality' :
                viewState.type === 'parent-categories' ? 'Parent Category' :
                viewState.type === 'child-categories' ? 'Child Category' : 'Item'
              }
            </DialogTitle>
          </DialogHeader>
          <ItemForm 
            viewState={viewState}
            editingItem={editingItem}
            onSave={handleSave}
            onCancel={() => {
              setShowAddDialog(false);
              setEditingItem(null);
            }}
            countries={countries}
            cities={cities}
            categories={categories}
          />
        </DialogContent>
      </Dialog>

      {/* Business Add/Edit Dialog */}
      <Dialog open={showAddBusinessDialog} onOpenChange={(open) => {
        if (!open) {
          setShowAddBusinessDialog(false);
          setEditingBusiness(null);
        }
      }}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto" aria-describedby="business-form-description">
          <DialogHeader>
            <DialogTitle>{editingBusiness ? 'Edit Business' : 'Add New Business'}</DialogTitle>
            <p id="business-form-description" className="sr-only">
              Form to {editingBusiness ? 'edit existing' : 'add new'} business information including name, summary, and other details.
            </p>
          </DialogHeader>
          <BusinessForm
            key={editingBusiness?.id || 'new'}
            business={editingBusiness}
            categories={categories}
            cities={cities}
            localities={localities}
            countries={countries}
            onSave={(businessData) => {
              console.log('💾 [Dialog] Saving business data:', businessData);
              saveBusinessMutation.mutate(businessData);
            }}
            onCancel={() => {
              console.log('❌ [Dialog] Cancelling edit');
              setShowAddBusinessDialog(false);
              setEditingBusiness(null);
            }}
          />
          

        </DialogContent>
      </Dialog>

      {/* CSV Import Dialog */}
      <Dialog open={showImportDialog} onOpenChange={(open) => {
        if (!open) {
          setShowImportDialog(false);
          setImportFile(null);
          setImportProgress(0);
        }
      }}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Import Businesses from CSV</DialogTitle>
          </DialogHeader>
          <div className="space-y-6">
            <div className="space-y-2">
              <Label>CSV File</Label>
              <Input
                type="file"
                accept=".csv"
                onChange={(e) => setImportFile(e.target.files?.[0] || null)}
                disabled={isImporting}
              />
              <p className="text-sm text-gray-600">
                Select a CSV file with business data. Download the sample CSV to see the required format.
              </p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium mb-2">Required CSV Columns:</h4>
              <div className="grid grid-cols-2 gap-2 text-sm">
                <div>• name (required)</div>
                <div>• businessSummary</div>
                <div>• yearOfEstablishment</div>
                <div>• numberOfEmployees</div>
                <div>• gstin</div>
                <div>• modeOfPayment</div>
                <div>• email</div>
                <div>• contactNumber</div>
                <div>• whatsappNumber</div>
                <div>• address</div>
                <div>• postcode</div>
                <div>• cityName</div>
                <div>• localityName</div>
                <div>• categories</div>
                <div>• isClaimed (true/false)</div>
                <div>• isApprovedByAdmin (true/false)</div>
                <div>• isFeaturedBusiness (true/false)</div>
              </div>
            </div>

            {isImporting && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Importing businesses...</span>
                  <span>{importProgress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                    style={{ width: `${importProgress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex justify-end space-x-2">
              <Button 
                variant="outline" 
                onClick={() => setShowImportDialog(false)}
                disabled={isImporting}
              >
                Cancel
              </Button>
              <Button 
                onClick={handleCSVImport}
                disabled={!importFile || isImporting}
              >
                {isImporting ? 'Importing...' : 'Import CSV'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

    </div>
  );
}

// Form Component (same as before)
function ItemForm({ 
  viewState, 
  editingItem, 
  onSave, 
  onCancel, 
  countries,
  cities,
  categories
}: { 
  viewState: ViewState;
  editingItem: any;
  onSave: (data: any) => void; 
  onCancel: () => void;
  countries: Country[];
  cities: City[];
  categories: ServiceCategory[];
}) {
  const [formData, setFormData] = useState(editingItem || {});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const renderFormFields = () => {
    switch (viewState.type) {
      case 'countries':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Basic Information</h3>
              <div>
                <Label htmlFor="name">Country Name</Label>
                <Input
                  id="name"
                  value={formData.name || ''}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="United States"
                  required
                />
              </div>
              <div>
                <Label htmlFor="code">Country Code</Label>
                <Input
                  id="code"
                  value={formData.code || ''}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value.toLowerCase() })}
                  placeholder="us"
                  required
                />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <RichTextEditor
                  value={formData.description || ''}
                  onChange={(value) => setFormData({ ...formData, description: value })}
                  placeholder="Brief description about this country's services"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="featureImage">Feature Image</Label>
                <ObjectUploader
                  maxNumberOfFiles={1}
                  maxFileSize={10485760}
                  onGetUploadParameters={async () => {
                    const response = await fetch('/api/objects/upload', { method: 'POST' });
                    const { uploadURL } = await response.json();
                    return { method: 'PUT' as const, url: uploadURL };
                  }}
                  onComplete={(result) => {
                    setFormData({ ...formData, featureImageUrl: result.uploadURL });
                  }}
                  currentImageUrl={formData.featureImageUrl}
                  onRemove={() => setFormData({ ...formData, featureImageUrl: null })}
                >
                  Upload Feature Image
                </ObjectUploader>
                <p className="text-xs text-gray-500 mt-1">Optional hero image for the country page</p>
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  id="isActive"
                  checked={formData.isActive ?? true}
                  onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
                />
                <Label htmlFor="isActive">Active</Label>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">SEO Settings</h3>
              <div>
                <Label htmlFor="metaTitle">Meta Title</Label>
                <Input
                  id="metaTitle"
                  value={formData.metaTitle || ''}
                  onChange={(e) => setFormData({ ...formData, metaTitle: e.target.value })}
                  placeholder="Professional Services in United States | BarkClone"
                  maxLength={60}
                />
                <p className="text-xs text-gray-500 mt-1">Recommended: 50-60 characters</p>
              </div>
              <div>
                <Label htmlFor="metaDescription">Meta Description</Label>
                <Textarea
                  id="metaDescription"
                  value={formData.metaDescription || ''}
                  onChange={(e) => setFormData({ ...formData, metaDescription: e.target.value })}
                  placeholder="Find trusted professionals in United States. Get quotes for home services, business services, and more."
                  rows={3}
                  maxLength={160}
                />
                <p className="text-xs text-gray-500 mt-1">Recommended: 150-160 characters</p>
              </div>
              <div>
                <Label htmlFor="metaKeywords">Meta Keywords</Label>
                <Input
                  id="metaKeywords"
                  value={formData.metaKeywords || ''}
                  onChange={(e) => setFormData({ ...formData, metaKeywords: e.target.value })}
                  placeholder="professional services, United States, contractors, specialists"
                />
                <p className="text-xs text-gray-500 mt-1">Comma-separated keywords</p>
              </div>
            </div>
          </div>
        );
      case 'cities':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Basic Information</h3>
              <div>
                <Label htmlFor="countryId">Country</Label>
                <Select
                  value={formData.countryId || (viewState.type === 'cities' && viewState.countryId ? viewState.countryId : '')}
                  onValueChange={(value) => setFormData({ ...formData, countryId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map((country) => (
                      <SelectItem key={country.id} value={country.id}>
                        {country.name} ({country.code.toUpperCase()})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="name">City Name</Label>
                <Input
                  id="name"
                  value={formData.name || ''}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="New York"
                  required
                />
              </div>
              <div>
                <Label htmlFor="slug">URL Slug</Label>
                <Input
                  id="slug"
                  value={formData.slug || ''}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
                  placeholder="new-york"
                  required
                />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <RichTextEditor
                  value={formData.description || ''}
                  onChange={(value) => setFormData({ ...formData, description: value })}
                  placeholder="Brief description about services available in this city"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="featureImage">Feature Image</Label>
                <ObjectUploader
                  maxNumberOfFiles={1}
                  maxFileSize={10485760}
                  onGetUploadParameters={async () => {
                    const response = await fetch('/api/objects/upload', { method: 'POST' });
                    const { uploadURL } = await response.json();
                    return { method: 'PUT' as const, url: uploadURL };
                  }}
                  onComplete={(result) => {
                    setFormData({ ...formData, featureImageUrl: result.uploadURL });
                  }}
                  currentImageUrl={formData.featureImageUrl}
                  onRemove={() => setFormData({ ...formData, featureImageUrl: null })}
                >
                  Upload Feature Image
                </ObjectUploader>
                <p className="text-xs text-gray-500 mt-1">Optional hero image for the city page</p>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="isPopular"
                  checked={formData.isPopular || false}
                  onChange={(e) => setFormData({ ...formData, isPopular: e.target.checked })}
                  className="w-4 h-4 text-primary focus:ring-primary border-gray-300 rounded"
                />
                <Label htmlFor="isPopular" className="text-sm font-medium">
                  Popular City
                </Label>
                <span className="text-xs text-gray-500">(Featured in city lists)</span>
              </div>

              <div className="flex items-center space-x-2">
                <Switch
                  id="isActive"
                  checked={formData.isActive ?? true}
                  onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
                />
                <Label htmlFor="isActive">Active</Label>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">SEO Settings</h3>
              <div>
                <Label htmlFor="metaTitle">Meta Title</Label>
                <Input
                  id="metaTitle"
                  value={formData.metaTitle || ''}
                  onChange={(e) => setFormData({ ...formData, metaTitle: e.target.value })}
                  placeholder="Professional Services in New York | BarkClone"
                  maxLength={60}
                />
                <p className="text-xs text-gray-500 mt-1">Recommended: 50-60 characters</p>
              </div>
              <div>
                <Label htmlFor="metaDescription">Meta Description</Label>
                <Textarea
                  id="metaDescription"
                  value={formData.metaDescription || ''}
                  onChange={(e) => setFormData({ ...formData, metaDescription: e.target.value })}
                  placeholder="Find trusted professionals in New York. Get quotes for home services, business services, and more."
                  rows={3}
                  maxLength={160}
                />
                <p className="text-xs text-gray-500 mt-1">Recommended: 150-160 characters</p>
              </div>
              <div>
                <Label htmlFor="metaKeywords">Meta Keywords</Label>
                <Input
                  id="metaKeywords"
                  value={formData.metaKeywords || ''}
                  onChange={(e) => setFormData({ ...formData, metaKeywords: e.target.value })}
                  placeholder="New York professionals, contractors, specialists, services"
                />
                <p className="text-xs text-gray-500 mt-1">Comma-separated keywords</p>
              </div>
            </div>
          </div>
        );
      case 'localities':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Basic Information</h3>
              <div>
                <Label htmlFor="cityId">City</Label>
                <Select
                  value={formData.cityId || (viewState.type === 'localities' && viewState.cityId ? viewState.cityId : '')}
                  onValueChange={(value) => setFormData({ ...formData, cityId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select city" />
                  </SelectTrigger>
                  <SelectContent>
                    {cities.map((city) => (
                      <SelectItem key={city.id} value={city.id}>
                        {city.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="name">Locality Name</Label>
                <Input
                  id="name"
                  value={formData.name || ''}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Manhattan"
                  required
                />
              </div>
              <div>
                <Label htmlFor="slug">URL Slug</Label>
                <Input
                  id="slug"
                  value={formData.slug || ''}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
                  placeholder="manhattan"
                  required
                />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <RichTextEditor
                  value={formData.description || ''}
                  onChange={(value) => setFormData({ ...formData, description: value })}
                  placeholder="Brief description about services available in this locality"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="featureImage">Feature Image</Label>
                <ObjectUploader
                  maxNumberOfFiles={1}
                  maxFileSize={10485760}
                  onGetUploadParameters={async () => {
                    const response = await fetch('/api/objects/upload', { method: 'POST' });
                    const { uploadURL } = await response.json();
                    return { method: 'PUT' as const, url: uploadURL };
                  }}
                  onComplete={(result) => {
                    setFormData({ ...formData, featureImageUrl: result.uploadURL });
                  }}
                  currentImageUrl={formData.featureImageUrl}
                  onRemove={() => setFormData({ ...formData, featureImageUrl: null })}
                >
                  Upload Feature Image
                </ObjectUploader>
                <p className="text-xs text-gray-500 mt-1">Optional hero image for the locality page</p>
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  id="isActive"
                  checked={formData.isActive ?? true}
                  onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
                />
                <Label htmlFor="isActive">Active</Label>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">SEO Settings</h3>
              <div>
                <Label htmlFor="metaTitle">Meta Title</Label>
                <Input
                  id="metaTitle"
                  value={formData.metaTitle || ''}
                  onChange={(e) => setFormData({ ...formData, metaTitle: e.target.value })}
                  placeholder="Professional Services in Manhattan | BarkClone"
                  maxLength={60}
                />
                <p className="text-xs text-gray-500 mt-1">Recommended: 50-60 characters</p>
              </div>
              <div>
                <Label htmlFor="metaDescription">Meta Description</Label>
                <Textarea
                  id="metaDescription"
                  value={formData.metaDescription || ''}
                  onChange={(e) => setFormData({ ...formData, metaDescription: e.target.value })}
                  placeholder="Find trusted professionals in Manhattan. Get quotes for home services, business services, and more."
                  rows={3}
                  maxLength={160}
                />
                <p className="text-xs text-gray-500 mt-1">Recommended: 150-160 characters</p>
              </div>
              <div>
                <Label htmlFor="metaKeywords">Meta Keywords</Label>
                <Input
                  id="metaKeywords"
                  value={formData.metaKeywords || ''}
                  onChange={(e) => setFormData({ ...formData, metaKeywords: e.target.value })}
                  placeholder="Manhattan professionals, contractors, local services"
                />
                <p className="text-xs text-gray-500 mt-1">Comma-separated keywords</p>
              </div>
            </div>
          </div>
        );
      case 'parent-categories':
      case 'child-categories':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Basic Information</h3>
              <div>
                <Label htmlFor="name">Category Name</Label>
                <Input
                  id="name"
                  value={formData.name || ''}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Accounting"
                  required
                />
              </div>
              <div>
                <Label htmlFor="slug">URL Slug</Label>
                <Input
                  id="slug"
                  value={formData.slug || ''}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
                  placeholder="accounting"
                  required
                />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <RichTextEditor
                  value={formData.description || ''}
                  onChange={(value) => setFormData({ ...formData, description: value })}
                  placeholder="Professional accounting services and tax preparation"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="featureImage">Feature Image</Label>
                <ObjectUploader
                  maxNumberOfFiles={1}
                  maxFileSize={10485760}
                  onGetUploadParameters={async () => {
                    const response = await fetch('/api/objects/upload', { method: 'POST' });
                    const { uploadURL } = await response.json();
                    return { method: 'PUT' as const, url: uploadURL };
                  }}
                  onComplete={(result) => {
                    setFormData({ ...formData, featureImageUrl: result.uploadURL });
                  }}
                  currentImageUrl={formData.featureImageUrl}
                  onRemove={() => setFormData({ ...formData, featureImageUrl: null })}
                >
                  Upload Feature Image
                </ObjectUploader>
                <p className="text-xs text-gray-500 mt-1">Optional hero image for the category page</p>
              </div>
              {viewState.type === 'child-categories' && (
                <div>
                  <Label htmlFor="svgIcon">SVG Icon</Label>
                  <Textarea
                    id="svgIcon"
                    value={formData.svgIcon || ''}
                    onChange={(e) => setFormData({ ...formData, svgIcon: e.target.value })}
                    placeholder='<svg viewBox="0 0 24 24"><path d="..."/></svg>'
                    rows={4}
                    className="font-mono text-sm"
                  />
                  <p className="text-xs text-gray-500 mt-1">Optional SVG icon for subcategory display</p>
                </div>
              )}
              <div>
                <Label htmlFor="sortOrder">Sort Order</Label>
                <Input
                  id="sortOrder"
                  type="number"
                  value={formData.sortOrder || 1}
                  onChange={(e) => setFormData({ ...formData, sortOrder: parseInt(e.target.value) })}
                  placeholder="1"
                />
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  id="isActive"
                  checked={formData.isActive ?? true}
                  onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
                />
                <Label htmlFor="isActive">Active</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  id="isPopular"
                  checked={formData.isPopular ?? false}
                  onCheckedChange={(checked) => setFormData({ ...formData, isPopular: checked })}
                />
                <Label htmlFor="isPopular">Popular</Label>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">SEO Settings</h3>
              <div>
                <Label htmlFor="metaTitle">Meta Title</Label>
                <Input
                  id="metaTitle"
                  value={formData.metaTitle || ''}
                  onChange={(e) => setFormData({ ...formData, metaTitle: e.target.value })}
                  placeholder="Professional Accounting Services | BarkClone"
                  maxLength={60}
                />
                <p className="text-xs text-gray-500 mt-1">Recommended: 50-60 characters</p>
              </div>
              <div>
                <Label htmlFor="metaDescription">Meta Description</Label>
                <Textarea
                  id="metaDescription"
                  value={formData.metaDescription || ''}
                  onChange={(e) => setFormData({ ...formData, metaDescription: e.target.value })}
                  placeholder="Find qualified accounting professionals for tax preparation, bookkeeping, and financial services. Get free quotes from certified accountants."
                  rows={3}
                  maxLength={160}
                />
                <p className="text-xs text-gray-500 mt-1">Recommended: 150-160 characters</p>
              </div>
              <div>
                <Label htmlFor="metaKeywords">Meta Keywords</Label>
                <Input
                  id="metaKeywords"
                  value={formData.metaKeywords || ''}
                  onChange={(e) => setFormData({ ...formData, metaKeywords: e.target.value })}
                  placeholder="accounting, tax preparation, bookkeeping, financial services"
                />
                <p className="text-xs text-gray-500 mt-1">Comma-separated keywords</p>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {renderFormFields()}
      <div className="flex justify-end space-x-2 pt-6 border-t border-gray-200">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          {editingItem ? 'Update' : 'Save'}
        </Button>
      </div>
    </form>
  );
}



// Category Single-Select Component (Subcategories Only)
function CategorySelect({ 
  categories, 
  selectedCategory, 
  onSelectionChange 
}: {
  categories: any[];
  selectedCategory: string;
  onSelectionChange: (selected: string) => void;
}) {
  // Filter to show only subcategories (those with parentId)
  const subcategories = categories.filter(category => category.parentId);
  
  return (
    <Select value={selectedCategory} onValueChange={onSelectionChange}>
      <SelectTrigger data-testid="select-category">
        <SelectValue placeholder="Select a subcategory" />
      </SelectTrigger>
      <SelectContent>
        {subcategories.map((category) => (
          <SelectItem key={category.id} value={category.id}>
            {category.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

// Simple Review Form Component
function SimpleReviewForm({ 
  review, 
  onSave, 
  onCancel, 
  countries, 
  categories 
}: {
  review?: any;
  onSave: (data: any) => void;
  onCancel: () => void;
  countries: any[];
  categories: any[];
}) {
  const [formData, setFormData] = useState({
    customerName: review?.customerName || '',
    rating: review?.rating || 5,
    reviewText: review?.reviewText || '',
    countryId: review?.countryId || '',
    categoryId: review?.categoryIds && review.categoryIds.length > 0 ? review.categoryIds[0] : '',
    isActive: review?.isActive ?? true,
    id: review?.id || null
  });

  // Update form data when review changes (for editing)
  useEffect(() => {
    if (review) {
      setFormData({
        customerName: review.customerName || '',
        rating: review.rating || 5,
        reviewText: review.reviewText || '',
        countryId: review.countryId || '',
        categoryId: review.categoryIds && review.categoryIds.length > 0 ? review.categoryIds[0] : '',
        isActive: review.isActive ?? true,
        id: review.id || null
      });
    }
  }, [review]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.countryId) {
      alert('Please select a country');
      return;
    }
    
    if (!formData.categoryId) {
      alert('Please select a category');
      return;
    }
    
    // Clean the data before sending
    const cleanedData = {
      ...formData,
      countryId: formData.countryId,
      categoryIds: [formData.categoryId],
      position: 'home', // Default position since we removed the field
    };
    
    // Remove the old categoryId field since we're using categoryIds now
    delete cleanedData.categoryId;
    
    onSave(cleanedData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="customerName">Customer Name *</Label>
          <Input
            id="customerName"
            value={formData.customerName}
            onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
            required
            data-testid="input-customer-name"
          />
        </div>
        <div>
          <Label htmlFor="rating">Rating *</Label>
          <Select
            value={formData.rating.toString()}
            onValueChange={(value) => setFormData({ ...formData, rating: parseInt(value) })}
          >
            <SelectTrigger data-testid="select-rating">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[1, 2, 3, 4, 5].map((num) => (
                <SelectItem key={num} value={num.toString()}>
                  {num} Star{num > 1 ? 's' : ''} ({num === 1 ? 'Poor' : num === 2 ? 'Fair' : num === 3 ? 'Good' : num === 4 ? 'Very Good' : 'Excellent'})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label htmlFor="reviewText">Review Text *</Label>
        <Textarea
          id="reviewText"
          value={formData.reviewText}
          onChange={(e) => setFormData({ ...formData, reviewText: e.target.value })}
          rows={4}
          required
          placeholder="Enter the customer's review..."
          data-testid="textarea-review-text"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">

        <div>
          <Label htmlFor="isActive">Status</Label>
          <Select
            value={formData.isActive.toString()}
            onValueChange={(value) => setFormData({ ...formData, isActive: value === 'true' })}
          >
            <SelectTrigger data-testid="select-status">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="true">Active</SelectItem>
              <SelectItem value="false">Inactive</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Optional Advanced Settings */}
      <div className="grid grid-cols-2 gap-4 pt-4 border-t">
        <div>
          <Label htmlFor="country">Country *</Label>
          <Select
            value={formData.countryId}
            onValueChange={(value) => setFormData({ ...formData, countryId: value })}
            required
          >
            <SelectTrigger data-testid="select-country">
              <SelectValue placeholder="Select Country" />
            </SelectTrigger>
            <SelectContent>
              {(countries || []).map((country) => (
                <SelectItem key={country.id} value={country.id || ""}>
                  {country.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="category">Category *</Label>
          <CategorySelect
            categories={categories || []}
            selectedCategory={formData.categoryId}
            onSelectionChange={(selected) => setFormData({ ...formData, categoryId: selected })}
          />
        </div>
      </div>

      <div className="flex justify-end space-x-2 pt-6">
        <Button 
          type="button" 
          variant="outline" 
          onClick={onCancel}
          data-testid="button-cancel"
        >
          Cancel
        </Button>
        <Button 
          type="submit"
          data-testid="button-save"
        >
          {review ? 'Update' : 'Create'} Review
        </Button>
      </div>
    </form>
  );
}

// Business Edit Form Component  
function BusinessForm({ business, categories, cities, localities, countries, onSave, onCancel }: {
  business?: any;
  categories: any[];
  cities: any[];
  localities: any[];
  countries: any[];
  onSave: (data: any) => void;
  onCancel: () => void;
}) {
  // Category search state
  const [categorySearchTerm, setCategorySearchTerm] = useState('');
  const [categorySearchResults, setCategorySearchResults] = useState<any[]>([]);

  // Search categories function
  const searchCategories = async (term: string) => {
    if (!term.trim()) {
      setCategorySearchResults([]);
      return;
    }

    try {
      const response = await fetch(`/api/admin/categories/search?q=${encodeURIComponent(term)}`);
      const results = await response.json();
      setCategorySearchResults(results.slice(0, 10)); // Limit to 10 results
    } catch (error) {
      console.error('Error searching categories:', error);
      setCategorySearchResults([]);
    }
  };

  // Debounced category search
  React.useEffect(() => {
    const timeoutId = setTimeout(() => {
      searchCategories(categorySearchTerm);
    }, 300);
    return () => clearTimeout(timeoutId);
  }, [categorySearchTerm]);
  // Initialize form with business data or empty defaults
  const initializeFormData = () => {

    
    if (business && business.id) {
      const formData = {
        id: business.id,
        name: business.name || '',
        profilePicUrl: business.profilePicUrl || '',
        businessSummary: business.businessSummary || '',
        yearOfEstablishment: business.yearOfEstablishment || new Date().getFullYear(),
        numberOfEmployees: business.numberOfEmployees || 1,
        gstin: business.gstin || '',
        modeOfPayment: Array.isArray(business.modeOfPayment) ? business.modeOfPayment : [],
        isClaimed: !!business.isClaimed,
        isApprovedByAdmin: !!business.isApprovedByAdmin,
        isFeaturedBusiness: !!business.isFeaturedBusiness,
        // Contact information (multiple contacts support)
        contacts: business.contacts?.map(contact => ({
          id: contact.id || '',
          email: contact.email || '',
          contactNumber: contact.contactNumber || '',
          whatsappNumber: contact.whatsappNumber || '',
          address: contact.address || '',
          postcode: contact.postcode || '',
          countryId: contact.city?.countryId || '',
          cityId: contact.cityId || '',
          localityId: contact.localityId || '',
          isPrimary: contact.isPrimary || false
        })) || [],
        // Categories
        selectedCategories: business.categories?.map(cat => cat.categoryId) || []
      };

      return formData;
    }
    
    const emptyData = {
      id: '',
      name: '',
      profilePicUrl: '',
      businessSummary: '',
      yearOfEstablishment: new Date().getFullYear(),
      numberOfEmployees: 1,
      gstin: '',
      modeOfPayment: [],
      isClaimed: false,
      isApprovedByAdmin: false,
      isFeaturedBusiness: false,
      // Contact information (multiple contacts support)
      contacts: [{
        id: '',
        email: '',
        contactNumber: '',
        whatsappNumber: '',
        address: '',
        postcode: '',
        countryId: '',
        cityId: '',
        localityId: '',
        isPrimary: true
      }],
      // Categories
      selectedCategories: []
    };

    return emptyData;
  };

  const [formData, setFormData] = useState(() => initializeFormData());


  // Reset form when business changes
  React.useEffect(() => {
    const newFormData = initializeFormData();
    setFormData(newFormData);
  }, [business]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name) {
      alert('Business name is required');
      return;
    }
    if (!formData.contacts || formData.contacts.length === 0) {
      alert('At least one contact is required');
      return;
    }
    
    const primaryContact = formData.contacts.find(c => c.isPrimary);
    if (!primaryContact) {
      alert('Please mark one contact as primary');
      return;
    }
    if (!primaryContact.email) {
      alert('Primary contact email is required');
      return;
    }
    if (!primaryContact.contactNumber) {
      alert('Primary contact number is required');
      return;
    }
    if (!primaryContact.countryId) {
      alert('Primary contact country is required');
      return;
    }
    if (!primaryContact.cityId) {
      alert('Primary contact city is required');
      return;
    }
    
    if (!formData.selectedCategories || formData.selectedCategories.length === 0) {
      alert('Please select at least one category');
      return;
    }
    
    const businessData = {
      // Business basic info
      id: formData.id || undefined,
      name: formData.name,
      profilePicUrl: formData.profilePicUrl,
      businessSummary: formData.businessSummary,
      yearOfEstablishment: formData.yearOfEstablishment,
      numberOfEmployees: formData.numberOfEmployees,
      gstin: formData.gstin,
      modeOfPayment: Array.isArray(formData.modeOfPayment) ? formData.modeOfPayment : 
        formData.modeOfPayment ? formData.modeOfPayment.split(',').map((s: string) => s.trim()) : [],
      isClaimed: formData.isClaimed,
      isApprovedByAdmin: formData.isApprovedByAdmin,
      isFeaturedBusiness: formData.isFeaturedBusiness,
      
      // Contact info (multiple contacts)
      contacts: formData.contacts.filter(contact => 
        contact.email || contact.contactNumber || contact.address
      ),
      
      // Categories
      categories: formData.selectedCategories
    };
    
    // Remove empty id field for new businesses
    if (!businessData.id) {
      delete businessData.id;
    }
    
    onSave(businessData);
  };


  


  return (
    <form onSubmit={handleSubmit} className="space-y-6">

      
      {/* Basic Business Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Basic Information</h3>
          
          <div>
            <Label htmlFor="name">Business Name *</Label>
            <Input
              id="name"
              value={formData.name || ''}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="ABC Company Ltd"
              required
              data-testid="input-business-name"
            />
          </div>

          <div>
            <Label htmlFor="businessSummary">Business Summary</Label>
            <Textarea
              id="businessSummary"
              value={formData.businessSummary || ''}
              onChange={(e) => setFormData({ ...formData, businessSummary: e.target.value })}
              placeholder="Brief description of the business..."
              rows={3}
              data-testid="textarea-business-summary"
            />
          </div>

          <div>
            <Label htmlFor="gstin">GSTIN</Label>
            <Input
              id="gstin"
              value={formData.gstin || ''}
              onChange={(e) => setFormData({ ...formData, gstin: e.target.value })}
              placeholder="22AAAAA0000A1Z5"
              data-testid="input-gstin"
            />
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-gray-900">Business Details</h3>
          
          <div>
            <Label htmlFor="yearOfEstablishment">Year of Establishment</Label>
            <Input
              id="yearOfEstablishment"
              type="number"
              value={formData.yearOfEstablishment}
              onChange={(e) => setFormData({ ...formData, yearOfEstablishment: parseInt(e.target.value) })}
              min="1900"
              max={new Date().getFullYear()}
            />
          </div>

          <div>
            <Label htmlFor="numberOfEmployees">Number of Employees</Label>
            <Input
              id="numberOfEmployees"
              type="number"
              value={formData.numberOfEmployees}
              onChange={(e) => setFormData({ ...formData, numberOfEmployees: parseInt(e.target.value) })}
              min="1"
            />
          </div>

          <div>
            <Label htmlFor="modeOfPayment">Payment Methods (comma-separated)</Label>
            <Input
              id="modeOfPayment"
              value={Array.isArray(formData.modeOfPayment) ? formData.modeOfPayment.join(', ') : formData.modeOfPayment}
              onChange={(e) => setFormData({ ...formData, modeOfPayment: e.target.value })}
              placeholder="Cash, Credit Card, UPI, Net Banking"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Switch
                id="isClaimed"
                checked={formData.isClaimed}
                onCheckedChange={(checked) => setFormData({ ...formData, isClaimed: checked })}
              />
              <Label htmlFor="isClaimed">Business is Claimed</Label>
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="isApprovedByAdmin"
                checked={formData.isApprovedByAdmin}
                onCheckedChange={(checked) => setFormData({ ...formData, isApprovedByAdmin: checked })}
              />
              <Label htmlFor="isApprovedByAdmin">Approved by Admin</Label>
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="isFeaturedBusiness"
                checked={formData.isFeaturedBusiness}
                onCheckedChange={(checked) => setFormData({ ...formData, isFeaturedBusiness: checked })}
              />
              <Label htmlFor="isFeaturedBusiness">Featured Business</Label>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Information - Multiple Contacts */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Contact Information</h3>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              const newContact = {
                id: '',
                email: '',
                contactNumber: '',
                whatsappNumber: '',
                address: '',
                postcode: '',
                countryId: '',
                cityId: '',
                localityId: '',
                isPrimary: false
              };
              setFormData({ 
                ...formData, 
                contacts: [...formData.contacts, newContact] 
              });
            }}
            data-testid="button-add-contact"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Contact
          </Button>
        </div>

        {formData.contacts?.map((contact, index) => (
          <div key={index} className="border rounded-lg p-4 space-y-4 bg-gray-50">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <h4 className="font-medium">Contact {index + 1}</h4>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id={`contact-primary-${index}`}
                    checked={contact.isPrimary}
                    onCheckedChange={(checked) => {
                      const newContacts = formData.contacts.map((c, i) => ({
                        ...c,
                        isPrimary: i === index ? !!checked : false
                      }));
                      setFormData({ ...formData, contacts: newContacts });
                    }}
                    data-testid={`checkbox-primary-contact-${index}`}
                  />
                  <Label htmlFor={`contact-primary-${index}`} className="text-sm">
                    Primary Contact
                  </Label>
                </div>
              </div>
              
              {formData.contacts.length > 1 && (
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  onClick={() => {
                    const newContacts = formData.contacts.filter((_, i) => i !== index);
                    // If we removed the primary contact, make the first one primary
                    if (contact.isPrimary && newContacts.length > 0) {
                      newContacts[0].isPrimary = true;
                    }
                    setFormData({ ...formData, contacts: newContacts });
                  }}
                  data-testid={`button-remove-contact-${index}`}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor={`email-${index}`}>
                  Email {contact.isPrimary ? '*' : ''}
                </Label>
                <Input
                  id={`email-${index}`}
                  type="email"
                  value={contact.email || ''}
                  onChange={(e) => {
                    const newContacts = formData.contacts.map((c, i) => 
                      i === index ? { ...c, email: e.target.value } : c
                    );
                    setFormData({ ...formData, contacts: newContacts });
                  }}
                  placeholder="business@example.com"
                  required={contact.isPrimary}
                  data-testid={`input-contact-email-${index}`}
                />
              </div>

              <div>
                <Label htmlFor={`contactNumber-${index}`}>
                  Contact Number {contact.isPrimary ? '*' : ''}
                </Label>
                <Input
                  id={`contactNumber-${index}`}
                  value={contact.contactNumber || ''}
                  onChange={(e) => {
                    const newContacts = formData.contacts.map((c, i) => 
                      i === index ? { ...c, contactNumber: e.target.value } : c
                    );
                    setFormData({ ...formData, contacts: newContacts });
                  }}
                  placeholder="+91-9999999999"
                  required={contact.isPrimary}
                  data-testid={`input-contact-number-${index}`}
                />
              </div>

              <div>
                <Label htmlFor={`whatsappNumber-${index}`}>WhatsApp Number</Label>
                <Input
                  id={`whatsappNumber-${index}`}
                  value={contact.whatsappNumber || ''}
                  onChange={(e) => {
                    const newContacts = formData.contacts.map((c, i) => 
                      i === index ? { ...c, whatsappNumber: e.target.value } : c
                    );
                    setFormData({ ...formData, contacts: newContacts });
                  }}
                  placeholder="+91-9999999999"
                  data-testid={`input-whatsapp-number-${index}`}
                />
              </div>

              <div>
                <Label htmlFor={`postcode-${index}`}>Postcode</Label>
                <Input
                  id={`postcode-${index}`}
                  value={contact.postcode || ''}
                  onChange={(e) => {
                    const newContacts = formData.contacts.map((c, i) => 
                      i === index ? { ...c, postcode: e.target.value } : c
                    );
                    setFormData({ ...formData, contacts: newContacts });
                  }}
                  placeholder="110001"
                  data-testid={`input-postcode-${index}`}
                />
              </div>
            </div>

            <div>
              <Label htmlFor={`address-${index}`}>Address</Label>
              <Textarea
                id={`address-${index}`}
                value={contact.address || ''}
                onChange={(e) => {
                  const newContacts = formData.contacts.map((c, i) => 
                    i === index ? { ...c, address: e.target.value } : c
                  );
                  setFormData({ ...formData, contacts: newContacts });
                }}
                placeholder="Business address..."
                rows={2}
                data-testid={`textarea-address-${index}`}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor={`countryId-${index}`}>Country</Label>
                <Select 
                  value={contact.countryId || ''} 
                  onValueChange={(value) => {
                    const newContacts = formData.contacts.map((c, i) => 
                      i === index ? { ...c, countryId: value, cityId: '', localityId: '' } : c
                    );
                    setFormData({ ...formData, contacts: newContacts });
                  }}
                >
                  <SelectTrigger data-testid={`select-contact-country-${index}`}>
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map(country => (
                      <SelectItem key={country.id} value={country.id}>
                        {country.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor={`cityId-${index}`}>
                  City {contact.isPrimary ? '*' : ''}
                </Label>
                <Select 
                  value={contact.cityId || ''} 
                  onValueChange={(value) => {
                    const newContacts = formData.contacts.map((c, i) => 
                      i === index ? { ...c, cityId: value, localityId: '' } : c
                    );
                    setFormData({ ...formData, contacts: newContacts });
                  }}
                  disabled={!contact.countryId}
                >
                  <SelectTrigger data-testid={`select-contact-city-${index}`}>
                    <SelectValue placeholder="Select city" />
                  </SelectTrigger>
                  <SelectContent>
                    {cities
                      .filter(city => city.countryId === contact.countryId)
                      .map(city => (
                        <SelectItem key={city.id} value={city.id}>
                          {city.name}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor={`localityId-${index}`}>Locality</Label>
                <Select 
                  value={contact.localityId || ''} 
                  onValueChange={(value) => {
                    const newContacts = formData.contacts.map((c, i) => 
                      i === index ? { ...c, localityId: value } : c
                    );
                    setFormData({ ...formData, contacts: newContacts });
                  }}
                  disabled={!contact.cityId}
                >
                  <SelectTrigger data-testid={`select-contact-locality-${index}`}>
                    <SelectValue placeholder="Select locality" />
                  </SelectTrigger>
                  <SelectContent>
                    {localities
                      .filter(locality => locality.cityId === contact.cityId)
                      .map(locality => (
                        <SelectItem key={locality.id} value={locality.id}>
                          {locality.name}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Categories */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900">Service Categories</h3>
        
        <div>
          <Label>Search and Select Categories *</Label>
          <div className="space-y-3">
            {/* Category Search Input */}
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search categories..."
                value={categorySearchTerm}
                onChange={(e) => setCategorySearchTerm(e.target.value)}
                className="pl-10"
                data-testid="input-category-search"
              />
            </div>

            {/* Category Search Results */}
            {categorySearchTerm && categorySearchResults.length > 0 && (
              <div className="border rounded-md max-h-48 overflow-y-auto">
                <div className="p-2 bg-gray-50 border-b">
                  <p className="text-sm font-medium text-gray-700">Search Results ({categorySearchResults.length})</p>
                </div>
                <div className="p-2 space-y-2">
                  {categorySearchResults.map(category => (
                    <div key={category.id} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
                      <div className="flex items-center space-x-2 flex-1">
                        <div className="flex-1">
                          <p className="font-medium text-sm">{category.name}</p>
                          {category.parentName && (
                            <p className="text-xs text-gray-500">Parent: {category.parentName}</p>
                          )}
                        </div>
                      </div>
                      <Button
                        type="button"
                        size="sm"
                        variant={formData.selectedCategories?.includes(category.id) ? "destructive" : "outline"}
                        onClick={() => {
                          const currentCategories = formData.selectedCategories || [];
                          const isSelected = currentCategories.includes(category.id);
                          const newCategories = isSelected 
                            ? currentCategories.filter(id => id !== category.id)
                            : [...currentCategories, category.id];
                          setFormData({ ...formData, selectedCategories: newCategories });
                        }}
                        data-testid={`button-toggle-category-${category.id}`}
                      >
                        {formData.selectedCategories?.includes(category.id) ? 'Remove' : 'Add'}
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Selected Categories Display */}
            {formData.selectedCategories && formData.selectedCategories.length > 0 && (
              <div className="border rounded-md p-3">
                <p className="text-sm font-medium text-gray-700 mb-2">
                  Selected Categories ({formData.selectedCategories.length})
                </p>
                <div className="space-y-2">
                  {formData.selectedCategories.map(categoryId => {
                    const category = categories.find(c => c.id === categoryId);
                    if (!category) return null;
                    
                    return (
                      <div key={categoryId} className="flex items-center justify-between p-2 bg-blue-50 rounded">
                        <div>
                          <p className="font-medium text-sm">{category.name}</p>
                          {category.parentId && (
                            <p className="text-xs text-gray-500">
                              Parent: {categories.find(p => p.id === category.parentId)?.name}
                            </p>
                          )}
                        </div>
                        <Button
                          type="button"
                          size="sm"
                          variant="destructive"
                          onClick={() => {
                            const newCategories = formData.selectedCategories.filter(id => id !== categoryId);
                            setFormData({ ...formData, selectedCategories: newCategories });
                          }}
                          data-testid={`button-remove-selected-category-${categoryId}`}
                        >
                          Remove
                        </Button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Validation Message */}
            {(!formData.selectedCategories || formData.selectedCategories.length === 0) && (
              <p className="text-sm text-red-600">Please select at least one category</p>
            )}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end space-x-3 pt-6 border-t">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button 
          type="submit" 
          className="bg-blue-600 hover:bg-blue-700"
          data-testid="button-save-business"
        >
          {business?.id ? 'Update Business' : 'Create Business'}
        </Button>
      </div>
    </form>
  );
}