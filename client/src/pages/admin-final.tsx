import { useState } from "react";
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
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { useForm } from "react-hook-form";
import { RichTextEditor } from "@/components/rich-text-editor";
import { 
  Plus, Edit, Trash2, MapPin, Settings, ArrowLeft, ChevronRight, 
  BarChart3, User, LogOut, Lock, Home, Menu, X, FileText, ChevronDown, ChevronUp,
  Users, Bell, CreditCard, Filter, TrendingUp, Clock, MessageSquare, Mail, Smartphone,
  ArrowUpDown, ArrowUp, ArrowDown, Search, Eye, UserCheck, Zap, CheckSquare
} from "lucide-react";
import type { 
  ServiceCategory, 
  Country, 
  City, 
  Locality,
  Professional
} from "@shared/schema";

type ViewState = 
  | { type: 'dashboard' }
  | { type: 'countries' }
  | { type: 'cities'; countryId: string; countryName: string }
  | { type: 'localities'; cityId: string; cityName: string }
  | { type: 'parent-categories' }
  | { type: 'child-categories'; parentId: string; parentName: string }
  | { type: 'advanced-forms' }
  | { type: 'leads'; categoryId?: string; categoryName?: string }
  | { type: 'contact-leads' }
  | { type: 'professionals' }
  | { type: 'site-settings' }
  | { type: 'notification-settings' }
  | { type: 'payment-settings' };

const sidebarItems = [
  { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
  { id: 'locations', label: 'Locations', icon: MapPin },
  { id: 'categories', label: 'Categories', icon: Settings },
  { id: 'advanced-forms', label: 'Advanced Forms', icon: Zap },
  { id: 'leads', label: 'Popup Leads', icon: FileText },
  { id: 'contact-leads', label: 'Contact Leads', icon: MessageSquare },
  { id: 'professionals', label: 'Professionals', icon: Users },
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
  const [professionalSearchTerm, setProfessionalSearchTerm] = useState("");
  const [professionalVerificationFilter, setProfessionalVerificationFilter] = useState("all");
  const [selectedProfessional, setSelectedProfessional] = useState<Professional | null>(null);
  const [showAddProfessionalDialog, setShowAddProfessionalDialog] = useState(false);
  const [editingProfessional, setEditingProfessional] = useState<Professional | null>(null);
  const [contactLeadSearchTerm, setContactLeadSearchTerm] = useState("");
  const [contactLeadStatusFilter, setContactLeadStatusFilter] = useState("all");
  const [selectedContactLead, setSelectedContactLead] = useState<any>(null);
  const [viewingLead, setViewingLead] = useState<any>(null);
  const [editingLead, setEditingLead] = useState<any>(null);
  const [leadFormDialog, setLeadFormDialog] = useState<{
    open: boolean;
    categoryId: string;
    categoryName: string;
    fields: Array<{
      id: string;
      label: string;
      placeholder: string;
      type: 'text' | 'email' | 'phone' | 'textarea' | 'select' | 'checkbox' | 'radio';
      required: boolean;
      options?: string[];
      expanded?: boolean;
    }>;
  }>({
    open: false,
    categoryId: '',
    categoryName: '',
    fields: []
  });
  const [expandedField, setExpandedField] = useState<string | null>(null);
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

  const { data: professionals = [] } = useQuery<Professional[]>({
    queryKey: ["/api/admin/professionals"],
  });

  const { data: leads = [] } = useQuery<any[]>({
    queryKey: ["/api/leads"],
  });

  const { data: contactLeads = [] } = useQuery({
    queryKey: ["/api/admin/contact-leads"],
  });

  const { mutate: deleteProfessionalMutation } = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest(`/api/admin/professionals/${id}`, "DELETE");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/professionals"] });
      toast({
        title: "Success",
        description: "Professional deleted successfully",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to delete professional",
        variant: "destructive",
      });
    },
  });

  const { mutate: saveProfessionalMutation } = useMutation({
    mutationFn: async (professional: any) => {
      if (professional.id) {
        return apiRequest(`/api/admin/professionals/${professional.id}`, "PUT", professional);
      } else {
        return apiRequest("/api/admin/professionals", "POST", professional);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/professionals"] });
      setShowAddProfessionalDialog(false);
      setEditingProfessional(null);
      toast({
        title: "Success",
        description: "Professional saved successfully",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to save professional",
        variant: "destructive",
      });
    },
  });

  // Lead mutations
  const { mutate: deleteLeadMutation } = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest(`/api/leads/${id}`, "DELETE");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/leads"] });
      toast({
        title: "Success",
        description: "Lead deleted successfully",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to delete lead",
        variant: "destructive",
      });
    },
  });

  const { mutate: updateLeadMutation } = useMutation({
    mutationFn: async (lead: any) => {
      return apiRequest(`/api/leads/${lead.id}`, "PUT", lead);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/leads"] });
      setEditingLead(null);
      toast({
        title: "Success",
        description: "Lead updated successfully",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to update lead",
        variant: "destructive",
      });
    },
  });

  // Lead handlers
  const handleDeleteLead = async (leadId: string) => {
    if (confirm('Are you sure you want to delete this lead? This action cannot be undone.')) {
      deleteLeadMutation(leadId);
      setViewingLead(null);
    }
  };

  const handleSaveLead = (updatedLead: any) => {
    updateLeadMutation(updatedLead);
  };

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
    }
  };

  const handleDeleteProfessional = (id: string) => {
    if (confirm("Are you sure you want to delete this professional? This action cannot be undone.")) {
      deleteProfessionalMutation(id);
    }
  };

  const handleSaveProfessional = (professionalData: any) => {
    saveProfessionalMutation(professionalData);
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
      case 'advanced-forms':
        setViewState({ type: 'advanced-forms' });
        break;
      case 'leads':
        setViewState({ type: 'leads' });
        break;
      case 'contact-leads':
        setViewState({ type: 'contact-leads' });
        break;
      case 'professionals':
        setViewState({ type: 'professionals' });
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

  const handleManageLeadForm = (categoryId: string, categoryName: string) => {
    setLeadFormDialog({
      open: true,
      categoryId,
      categoryName,
      fields: [
        {
          id: '1',
          label: 'Your Name',
          placeholder: 'Enter your full name',
          type: 'text',
          required: true,
          expanded: false
        },
        {
          id: '2',
          label: 'Email Address',
          placeholder: 'Enter your email',
          type: 'email',
          required: true,
          expanded: false
        },
        {
          id: '3',
          label: 'Phone Number',
          placeholder: 'Enter your phone number',
          type: 'phone',
          required: false,
          expanded: false
        }
      ]
    });
  };

  const addFormField = () => {
    const newField = {
      id: Date.now().toString(),
      label: 'New Field',
      placeholder: 'Enter placeholder',
      type: 'text' as const,
      required: false,
      expanded: true
    };
    setLeadFormDialog(prev => ({
      ...prev,
      fields: [...prev.fields, newField]
    }));
  };

  const updateFormField = (fieldId: string, updates: Partial<typeof leadFormDialog.fields[0]>) => {
    setLeadFormDialog(prev => ({
      ...prev,
      fields: prev.fields.map(field => 
        field.id === fieldId ? { ...field, ...updates } : field
      )
    }));
  };

  const removeFormField = (fieldId: string) => {
    setLeadFormDialog(prev => ({
      ...prev,
      fields: prev.fields.filter(field => field.id !== fieldId)
    }));
  };

  const saveLeadForm = () => {
    toast({
      title: "Lead Form Saved",
      description: `Form for "${leadFormDialog.categoryName}" saved with ${leadFormDialog.fields.length} fields`,
    });
    console.log('Saving lead form:', leadFormDialog);
    setLeadFormDialog(prev => ({ ...prev, open: false }));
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
              (item.id === 'leads' && viewState.type === 'leads') ||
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
    const countryCities = cities.filter(city => city.countryId === countryId);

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

        <Card>
          <CardContent className="p-0">
            <Table key={`cities-${countryCities.length}-${countryCities.map(c => c.id).join('-')}`}>
              <TableHeader>
                <TableRow>
                  <TableHead>City Name</TableHead>
                  <TableHead>Slug</TableHead>
                  <TableHead>Localities</TableHead>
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
                          variant="outline"
                          className="bg-green-50 text-green-700 hover:bg-green-100"
                          onClick={() => handleManageLeadForm(category.id, category.name)}
                        >
                          Manage Lead Form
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
    const childCategories = categories.filter(c => c.parentId === viewState.parentId);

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

        <Card>
          <CardContent className="p-0">
            <Table key={`child-categories-${childCategories.length}-${childCategories.map(c => c.id).join('-')}`}>
              <TableHeader>
                <TableRow>
                  <TableHead>Category Name</TableHead>
                  <TableHead>Slug</TableHead>
                  <TableHead>Sort Order</TableHead>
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
                      <Badge variant={category.isActive ? "default" : "secondary"}>
                        {category.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="bg-green-50 text-green-700 hover:bg-green-100"
                          onClick={() => handleManageLeadForm(category.id, category.name)}
                        >
                          Manage Lead Form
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
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  };

  // Mock lead data for demonstration (expanded to 25 leads)
  const mockLeads = [
    { id: '1', categoryId: 'health', categoryName: 'Health & Wellness', customerName: 'John Doe', email: 'john@example.com', phone: '+1234567890', status: 'new', createdAt: '2025-01-15T10:30:00Z', budget: '$500-1000' },
    { id: '2', categoryId: 'home', categoryName: 'Home Improvement', customerName: 'Jane Smith', email: 'jane@example.com', phone: '+0987654321', status: 'contacted', createdAt: '2025-01-15T09:15:00Z', budget: '$1000-2000' },
    { id: '3', categoryId: 'business', categoryName: 'Business Services', customerName: 'Mike Johnson', email: 'mike@example.com', phone: '+1122334455', status: 'qualified', createdAt: '2025-01-14T16:45:00Z', budget: '$2000+' },
    { id: '4', categoryId: 'health', categoryName: 'Health & Wellness', customerName: 'Sarah Wilson', email: 'sarah@example.com', phone: '+5566778899', status: 'new', createdAt: '2025-01-14T14:20:00Z', budget: '$300-500' },
    { id: '5', categoryId: 'education', categoryName: 'Education & Training', customerName: 'David Brown', email: 'david@example.com', phone: '+9988776655', status: 'contacted', createdAt: '2025-01-13T11:10:00Z', budget: '$200-500' },
    { id: '6', categoryId: 'health', categoryName: 'Health & Wellness', customerName: 'Emily Davis', email: 'emily@example.com', phone: '+1111222233', status: 'qualified', createdAt: '2025-01-13T08:00:00Z', budget: '$800-1200' },
    { id: '7', categoryId: 'home', categoryName: 'Home Improvement', customerName: 'Robert Miller', email: 'robert@example.com', phone: '+2222333344', status: 'new', createdAt: '2025-01-12T15:30:00Z', budget: '$1500-3000' },
    { id: '8', categoryId: 'business', categoryName: 'Business Services', customerName: 'Lisa Garcia', email: 'lisa@example.com', phone: '+3333444455', status: 'contacted', createdAt: '2025-01-12T12:00:00Z', budget: '$3000+' },
    { id: '9', categoryId: 'education', categoryName: 'Education & Training', customerName: 'Tom Anderson', email: 'tom@example.com', phone: '+4444555566', status: 'new', createdAt: '2025-01-11T17:45:00Z', budget: '$400-600' },
    { id: '10', categoryId: 'health', categoryName: 'Health & Wellness', customerName: 'Maria Lopez', email: 'maria@example.com', phone: '+5555666677', status: 'qualified', createdAt: '2025-01-11T10:20:00Z', budget: '$600-900' },
    { id: '11', categoryId: 'home', categoryName: 'Home Improvement', customerName: 'James Taylor', email: 'james@example.com', phone: '+6666777788', status: 'contacted', createdAt: '2025-01-10T14:15:00Z', budget: '$2000-4000' },
    { id: '12', categoryId: 'business', categoryName: 'Business Services', customerName: 'Anna White', email: 'anna@example.com', phone: '+7777888899', status: 'new', createdAt: '2025-01-10T11:30:00Z', budget: '$1200-2000' },
    { id: '13', categoryId: 'education', categoryName: 'Education & Training', customerName: 'Chris Martin', email: 'chris@example.com', phone: '+8888999900', status: 'contacted', createdAt: '2025-01-09T16:00:00Z', budget: '$300-500' },
    { id: '14', categoryId: 'health', categoryName: 'Health & Wellness', customerName: 'Sandra Lee', email: 'sandra@example.com', phone: '+9999000011', status: 'qualified', createdAt: '2025-01-09T09:45:00Z', budget: '$700-1100' },
    { id: '15', categoryId: 'home', categoryName: 'Home Improvement', customerName: 'Kevin Clark', email: 'kevin@example.com', phone: '+1010111122', status: 'new', createdAt: '2025-01-08T13:20:00Z', budget: '$1800-3500' },
    { id: '16', categoryId: 'business', categoryName: 'Business Services', customerName: 'Rachel Green', email: 'rachel@example.com', phone: '+1111222233', status: 'contacted', createdAt: '2025-01-08T08:10:00Z', budget: '$2500+' },
    { id: '17', categoryId: 'education', categoryName: 'Education & Training', customerName: 'Paul Walker', email: 'paul@example.com', phone: '+1212333444', status: 'qualified', createdAt: '2025-01-07T15:50:00Z', budget: '$450-700' },
    { id: '18', categoryId: 'health', categoryName: 'Health & Wellness', customerName: 'Michelle Turner', email: 'michelle@example.com', phone: '+1313444555', status: 'new', createdAt: '2025-01-07T12:40:00Z', budget: '$550-850' },
    { id: '19', categoryId: 'home', categoryName: 'Home Improvement', customerName: 'Daniel Harris', email: 'daniel@example.com', phone: '+1414555666', status: 'contacted', createdAt: '2025-01-06T17:25:00Z', budget: '$2200-4500' },
    { id: '20', categoryId: 'business', categoryName: 'Business Services', customerName: 'Jennifer Adams', email: 'jennifer@example.com', phone: '+1515666777', status: 'qualified', createdAt: '2025-01-06T10:15:00Z', budget: '$1800-3000' },
    { id: '21', categoryId: 'education', categoryName: 'Education & Training', customerName: 'Mark Rodriguez', email: 'mark@example.com', phone: '+1616777888', status: 'new', createdAt: '2025-01-05T14:35:00Z', budget: '$350-550' },
    { id: '22', categoryId: 'health', categoryName: 'Health & Wellness', customerName: 'Laura King', email: 'laura@example.com', phone: '+1717888999', status: 'contacted', createdAt: '2025-01-05T11:05:00Z', budget: '$650-1000' },
    { id: '23', categoryId: 'home', categoryName: 'Home Improvement', customerName: 'Steven Moore', email: 'steven@example.com', phone: '+1818999000', status: 'qualified', createdAt: '2025-01-04T16:20:00Z', budget: '$3000-5000' },
    { id: '24', categoryId: 'business', categoryName: 'Business Services', customerName: 'Amanda Scott', email: 'amanda@example.com', phone: '+1919000111', status: 'new', createdAt: '2025-01-04T09:30:00Z', budget: '$2000-3500' },
    { id: '25', categoryId: 'education', categoryName: 'Education & Training', customerName: 'Brian Hall', email: 'brian@example.com', phone: '+2020111222', status: 'contacted', createdAt: '2025-01-03T13:55:00Z', budget: '$400-650' }
  ];

  const getSortedAndFilteredLeads = () => {
    let filteredLeads = selectedCategory === 'all' 
      ? mockLeads 
      : mockLeads.filter(lead => lead.categoryId === selectedCategory);

    // Sort leads
    filteredLeads = filteredLeads.sort((a, b) => {
      let aValue, bValue;
      
      switch (sortBy) {
        case 'name':
          aValue = a.customerName.toLowerCase();
          bValue = b.customerName.toLowerCase();
          break;
        case 'category':
          aValue = a.categoryName.toLowerCase();
          bValue = b.categoryName.toLowerCase();
          break;
        case 'date':
        default:
          aValue = new Date(a.createdAt).getTime();
          bValue = new Date(b.createdAt).getTime();
          break;
      }
      
      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return filteredLeads;
  };

  const getPaginatedLeads = () => {
    const sortedLeads = getSortedAndFilteredLeads();
    const startIndex = (currentPage - 1) * 20;
    return sortedLeads.slice(startIndex, startIndex + 20);
  };

  const getTotalPages = () => {
    return Math.ceil(getSortedAndFilteredLeads().length / 20);
  };

  const handleSort = (column: 'date' | 'name' | 'category') => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('desc');
    }
    setCurrentPage(1);
  };

  const renderLeads = () => {
    const categoryId = viewState.type === 'leads' ? viewState.categoryId : undefined;
    const categoryName = viewState.type === 'leads' ? viewState.categoryName : undefined;
    
    // Filter leads by category if specified
    const filteredLeads = categoryId 
      ? leads.filter(lead => lead.categoryId === categoryId)
      : leads;
    
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-2">
              <button onClick={() => setViewState({ type: 'dashboard' })} className="hover:text-purple-600">
                Dashboard
              </button>
              <span>/</span>
              <span className="text-gray-900">Popup Leads</span>
              {categoryName && (
                <>
                  <span>/</span>
                  <span className="text-gray-900">{categoryName}</span>
                </>
              )}
            </nav>
            <h1 className="text-2xl font-bold text-gray-900">
              {categoryName ? `${categoryName} Leads` : 'All Popup Leads'}
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              {filteredLeads.length} {filteredLeads.length === 1 ? 'lead' : 'leads'} found
            </p>
          </div>
          <div className="flex space-x-2">
            <Select value={categoryId || 'all'} onValueChange={(value) => {
              if (value === 'all') {
                setViewState({ type: 'leads' });
              } else {
                const category = categories.find(c => c.id === value);
                setViewState({ 
                  type: 'leads', 
                  categoryId: value, 
                  categoryName: category?.name || 'Unknown' 
                });
              }
            }}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <Card>
          <CardContent className="p-0">
            {filteredLeads.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Service</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLeads.map((lead) => {
                    const category = categories.find(c => c.id === lead.categoryId);
                    return (
                      <TableRow key={lead.id}>
                        <TableCell className="font-medium">
                          <div>
                            <p className="font-semibold text-sm">{category?.name || 'Unknown'}</p>
                            <p className="text-xs text-gray-500">ID: {lead.id.slice(0, 8)}...</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium text-sm">{lead.customerName || 'N/A'}</p>
                            <p className="text-xs text-gray-500">{lead.customerEmail || 'No email'}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="text-sm">{lead.customerPhone || 'N/A'}</p>
                            <p className="text-xs text-gray-500">{lead.customerEmail || 'N/A'}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="text-sm">{lead.location || 'Not specified'}</p>
                            <p className="text-xs text-gray-500">{lead.postcode || ''}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant={lead.status === 'completed' ? 'default' : lead.status === 'incomplete' ? 'secondary' : 'outline'}>
                            {lead.status || 'pending'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <p className="text-sm">{lead.createdAt ? new Date(lead.createdAt).toLocaleDateString() : 'N/A'}</p>
                          <p className="text-xs text-gray-500">{lead.createdAt ? new Date(lead.createdAt).toLocaleTimeString() : ''}</p>
                        </TableCell>
                        <TableCell>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => setViewingLead(lead)}
                            data-testid={`button-view-lead-${lead.id}`}
                          >
                            <Eye className="w-4 h-4 mr-1" />
                            View
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <FileText className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <p className="text-lg font-medium">No leads found</p>
                <p className="text-sm">
                  {categoryName ? `No leads submitted for ${categoryName} yet.` : 'No leads submitted yet.'}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    );
  };

  // Lead Detail Popup Component
  const renderLeadDetailPopup = () => {
    if (!viewingLead) return null;
    
    const category = categories.find(c => c.id === viewingLead.categoryId);
    
    return (
      <Dialog open={!!viewingLead} onOpenChange={() => setViewingLead(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <FileText className="w-5 h-5" />
              <span>Lead Details - {category?.name || 'Unknown Service'}</span>
            </DialogTitle>
          </DialogHeader>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Customer Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Customer Information</h3>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-600">Full Name</label>
                  <p className="text-sm text-gray-900">{viewingLead.customerName || 'N/A'}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Email</label>
                  <p className="text-sm text-gray-900">{viewingLead.customerEmail || 'N/A'}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Phone</label>
                  <p className="text-sm text-gray-900">{viewingLead.customerPhone || 'N/A'}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Location</label>
                  <p className="text-sm text-gray-900">{viewingLead.location || 'Not specified'}</p>
                </div>
                {viewingLead.postcode && (
                  <div>
                    <label className="text-sm font-medium text-gray-600">Postcode</label>
                    <p className="text-sm text-gray-900">{viewingLead.postcode}</p>
                  </div>
                )}
              </div>
            </div>
            
            {/* Lead Details */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Lead Details</h3>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-600">Service Category</label>
                  <p className="text-sm text-gray-900">{category?.name || 'Unknown'}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Status</label>
                  <Badge variant={viewingLead.status === 'completed' ? 'default' : viewingLead.status === 'incomplete' ? 'secondary' : 'outline'}>
                    {viewingLead.status || 'pending'}
                  </Badge>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Lead ID</label>
                  <p className="text-sm text-gray-900 font-mono">{viewingLead.id}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600">Submitted Date</label>
                  <p className="text-sm text-gray-900">
                    {viewingLead.createdAt ? new Date(viewingLead.createdAt).toLocaleString() : 'N/A'}
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Form Responses */}
          {viewingLead.formData && Object.keys(viewingLead.formData).length > 0 && (
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-gray-900 border-b pb-2 mb-4">Form Responses</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(viewingLead.formData).map(([key, value]) => (
                  <div key={key} className="space-y-1">
                    <label className="text-sm font-medium text-gray-600 capitalize">
                      {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                    </label>
                    <p className="text-sm text-gray-900 bg-gray-50 p-2 rounded border">
                      {Array.isArray(value) ? value.join(', ') : value || 'N/A'}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          <div className="flex justify-between pt-4 border-t">
            <div className="flex space-x-3">
              <Button 
                variant="outline" 
                onClick={() => {
                  setEditingLead(viewingLead);
                  setViewingLead(null);
                }}
                className="flex items-center space-x-2"
              >
                <Edit className="w-4 h-4" />
                <span>Edit Lead</span>
              </Button>
              <Button 
                variant="outline" 
                onClick={() => handleDeleteLead(viewingLead.id)}
                className="flex items-center space-x-2 text-red-600 hover:text-red-800 border-red-200 hover:border-red-300"
              >
                <Trash2 className="w-4 h-4" />
                <span>Delete Lead</span>
              </Button>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline" onClick={() => setViewingLead(null)}>
                Close
              </Button>
              <Button>
                Contact Customer
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  };

  const renderProfessionals = () => {
    const filteredProfessionals = professionals.filter((prof: Professional) => {
      const businessName = prof.businessName || '';
      const services = Array.isArray(prof.services) ? prof.services.join(' ') : (prof.services || '');
      const matchesSearch = businessName.toLowerCase().includes(professionalSearchTerm.toLowerCase()) ||
                           services.toLowerCase().includes(professionalSearchTerm.toLowerCase());
      const matchesVerification = professionalVerificationFilter === "all" || 
                                 (professionalVerificationFilter === "verified" && prof.isVerified) ||
                                 (professionalVerificationFilter === "unverified" && !prof.isVerified);
      return matchesSearch && matchesVerification;
    });

    const verifiedCount = professionals.filter((p: Professional) => p.isVerified).length;
    const avgRating = 4.5; // Placeholder until we have real ratings

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Professionals Management</h1>
            <p className="text-gray-600">Manage service professionals and their profiles</p>
          </div>
          <Button onClick={() => setShowAddProfessionalDialog(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Professional
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Professionals</p>
                  <p className="text-2xl font-bold text-gray-900">{professionals.length}</p>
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
                  <p className="text-sm text-gray-600">Verified</p>
                  <p className="text-2xl font-bold text-gray-900">{verifiedCount}</p>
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
                  <p className="text-sm text-gray-600">Avg Rating</p>
                  <p className="text-2xl font-bold text-gray-900">{avgRating}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <MapPin className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Locations</p>
                  <p className="text-2xl font-bold text-gray-900">{new Set(professionals.map((p: Professional) => p.location)).size}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Table */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Professionals ({filteredProfessionals.length})</CardTitle>
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <Search className="w-4 h-4 text-gray-500" />
                  <Input
                    placeholder="Search professionals..."
                    value={professionalSearchTerm}
                    onChange={(e) => setProfessionalSearchTerm(e.target.value)}
                    className="w-64"
                  />
                </div>
                <Select value={professionalVerificationFilter} onValueChange={setProfessionalVerificationFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="verified">Verified</SelectItem>
                    <SelectItem value="unverified">Unverified</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Professional</TableHead>
                  <TableHead>Business</TableHead>
                  <TableHead>Services</TableHead>
                  <TableHead>Contact</TableHead>
                  <TableHead>Rate</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProfessionals.map((professional: Professional) => (
                  <TableRow key={professional.id}>
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                          <User className="w-5 h-5 text-gray-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{professional.businessName || 'N/A'}</p>
                          <p className="text-sm text-gray-500">ID: {professional.id.slice(0, 8)}...</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">{professional.businessName || 'N/A'}</p>
                        <p className="text-sm text-gray-500">${professional.hourlyRate || 0}/hr</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{professional.services || 'General'}</Badge>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="text-sm">{professional.contactPhone || 'N/A'}</p>
                        <p className="text-sm text-gray-500">{professional.contactEmail || 'N/A'}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium">${professional.hourlyRate || 0}/hr</p>
                        <p className="text-sm text-gray-500">{professional.experience || 0} years</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      {professional.isVerified ? (
                        <Badge className="bg-green-100 text-green-800">Verified</Badge>
                      ) : (
                        <Badge variant="outline" className="border-orange-200 text-orange-800">Unverified</Badge>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setSelectedProfessional(professional)}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setEditingProfessional(professional)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-red-600 hover:text-red-800"
                          onClick={() => handleDeleteProfessional(professional.id)}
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

        {/* Professional Details Dialog */}
        <Dialog open={!!selectedProfessional} onOpenChange={() => setSelectedProfessional(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{selectedProfessional?.businessName || 'Professional Details'}</DialogTitle>
            </DialogHeader>
            {selectedProfessional && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Business Name</Label>
                    <p className="font-medium">{selectedProfessional.businessName || 'N/A'}</p>
                  </div>
                  <div>
                    <Label>Services</Label>
                    <p className="font-medium">{selectedProfessional.services || 'N/A'}</p>
                  </div>
                  <div>
                    <Label>Phone</Label>
                    <p className="font-medium">{selectedProfessional.contactPhone || 'N/A'}</p>
                  </div>
                  <div>
                    <Label>Email</Label>
                    <p className="font-medium">{selectedProfessional.contactEmail || 'N/A'}</p>
                  </div>
                  <div>
                    <Label>Hourly Rate</Label>
                    <p className="font-medium">${selectedProfessional.hourlyRate || 0}/hr</p>
                  </div>
                  <div>
                    <Label>Experience</Label>
                    <p className="font-medium">{selectedProfessional.experience || 0} years</p>
                  </div>
                  <div>
                    <Label>Status</Label>
                    <p className="font-medium">
                      {selectedProfessional.isVerified ? "Verified" : "Unverified"}
                    </p>
                  </div>
                  <div>
                    <Label>Active</Label>
                    <p className="font-medium">
                      {selectedProfessional.isActive ? "Active" : "Inactive"}
                    </p>
                  </div>
                </div>
                
                <div>
                  <Label>Bio</Label>
                  <p className="text-gray-700 mt-1">{selectedProfessional.bio || 'No bio provided'}</p>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Add/Edit Professional Dialog */}
        <Dialog open={showAddProfessionalDialog || !!editingProfessional} onOpenChange={() => {
          setShowAddProfessionalDialog(false);
          setEditingProfessional(null);
        }}>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingProfessional ? 'Edit Professional' : 'Add New Professional'}
              </DialogTitle>
            </DialogHeader>
            <ProfessionalForm
              professional={editingProfessional}
              onSave={handleSaveProfessional}
              onCancel={() => {
                setShowAddProfessionalDialog(false);
                setEditingProfessional(null);
              }}
            />
          </DialogContent>
        </Dialog>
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

  const renderAdvancedForms = () => {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-2">
              <button onClick={() => setViewState({ type: 'dashboard' })} className="hover:text-purple-600">
                Dashboard
              </button>
              <span>/</span>
              <span className="text-gray-900">Advanced Forms</span>
            </nav>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center space-x-2">
              <Zap className="w-6 h-6 text-blue-600" />
              <span>Advanced Form System</span>
              <Badge className="bg-blue-600">Bark.com Style</Badge>
            </h1>
            <p className="text-gray-600 mt-2">
              Create sophisticated multi-step forms with conditional logic, dynamic questioning, and smart progression
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="hover:shadow-lg transition-shadow border-blue-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Zap className="w-5 h-5 text-yellow-500" />
                <span>Conditional Logic</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-4">
                Dynamic questioning based on user responses with rule-based form flow
              </p>
              <div className="space-y-2">
                <div className="p-2 border-l-4 border-blue-400 bg-blue-50">
                  <div className="font-medium text-xs">Show/Hide Questions</div>
                </div>
                <div className="p-2 border-l-4 border-green-400 bg-green-50">
                  <div className="font-medium text-xs">Rule-based Branching</div>
                </div>
                <div className="p-2 border-l-4 border-purple-400 bg-purple-50">
                  <div className="font-medium text-xs">Smart Progression</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow border-green-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Settings className="w-5 h-5 text-blue-500" />
                <span>Form Builder</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-4">
                Visual form designer with rule configuration and real-time preview
              </p>
              <div className="text-sm space-y-1 text-gray-600">
                <div>• Multi-step organization</div>
                <div>• Field type selection</div>
                <div>• Validation rules</div>
                <div>• Conditional logic editor</div>
                <div>• Live preview mode</div>
              </div>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow border-purple-200">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Eye className="w-5 h-5 text-green-500" />
                <span>User Experience</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-4">
                Professional user experience with smart features and data persistence
              </p>
              <div className="text-sm space-y-1 text-gray-600">
                <div>• Smart progress tracking</div>
                <div>• Auto-save functionality</div>
                <div>• Exit confirmation</div>
                <div>• Field validation</div>
                <div>• Lead capture</div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-green-200 bg-green-50">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-green-800">
              <CheckSquare className="w-6 h-6" />
              <span>Implementation Status</span>
              <Badge className="bg-green-600">Complete</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h4 className="font-medium text-green-800">✅ Core Components:</h4>
                  <div className="text-sm space-y-1 text-green-700">
                    <div>• FormEngine class for conditional logic</div>
                    <div>• AdvancedQuoteForm with multi-step flow</div>
                    <div>• EnhancedFormBuilder with visual editor</div>
                    <div>• Enhanced database schema with rules</div>
                    <div>• API endpoints for form management</div>
                  </div>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium text-green-800">✅ Features Implemented:</h4>
                  <div className="text-sm space-y-1 text-green-700">
                    <div>• Smart progress calculation algorithm</div>
                    <div>• Form state persistence with localStorage</div>
                    <div>• Exit confirmation dialogs</div>
                    <div>• Custom field validation patterns</div>
                    <div>• Professional lead data collection</div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>🏗️ Live Demo Experience</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-4">
                Experience the complete Bark.com-style roofing form with real conditional logic,
                smart progression, and professional data collection.
              </p>
              <Button 
                onClick={() => window.open('/bark-demo', '_blank')}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                <Eye className="w-4 h-4 mr-2" />
                Open Demo Experience
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>⚡ Technical Implementation</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-4">
                Complete technical implementation ready for production with
                conditional logic engine, form builder, and data persistence.
              </p>
              <div className="space-y-2">
                <div className="text-xs bg-gray-100 p-2 rounded font-mono">
                  FormEngine.processRules(answers, fields)
                </div>
                <div className="text-xs bg-gray-100 p-2 rounded font-mono">
                  /api/categories/:id/advanced-form-fields
                </div>
                <div className="text-xs bg-gray-100 p-2 rounded font-mono">
                  SmartProgressCalculation((step × 60%) + (answers × 40%))
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>📋 Bark.com Example Implementation</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-sm text-gray-600">
                The roofing form example demonstrates real conditional logic from the Bark.com API:
              </p>
              
              <div className="grid grid-cols-4 gap-3">
                <div className="text-center p-3 bg-blue-50 rounded border">
                  <div className="text-lg font-bold text-blue-600">Step 1</div>
                  <div className="text-xs text-gray-600">Work Type</div>
                  <Badge variant="secondary" className="mt-1 text-xs">Conditional</Badge>
                </div>
                <div className="text-center p-3 bg-blue-50 rounded border">
                  <div className="text-lg font-bold text-blue-600">Step 2</div>
                  <div className="text-xs text-gray-600">Property Details</div>
                  <Badge variant="outline" className="mt-1 text-xs">Hide/Show</Badge>
                </div>
                <div className="text-center p-3 bg-blue-50 rounded border">
                  <div className="text-lg font-bold text-blue-600">Step 3</div>
                  <div className="text-xs text-gray-600">Roof Specs</div>
                  <Badge variant="default" className="mt-1 text-xs">Multi-select</Badge>
                </div>
                <div className="text-center p-3 bg-blue-50 rounded border">
                  <div className="text-lg font-bold text-blue-600">Step 4</div>
                  <div className="text-xs text-gray-600">Contact & Location</div>
                  <Badge variant="secondary" className="mt-1 text-xs">Validation</Badge>
                </div>
              </div>
              
              <div className="space-y-2">
                <h4 className="font-medium">Conditional Logic Examples:</h4>
                <div className="p-3 border-l-4 border-blue-500 bg-blue-50">
                  <div className="font-medium text-sm">Rule: Repair Questions</div>
                  <div className="text-xs text-gray-600">
                    IF user selects "Repair roof" → THEN show "What are the repair reasons?" with checkboxes
                  </div>
                </div>
                <div className="p-3 border-l-4 border-green-500 bg-green-50">
                  <div className="font-medium text-sm">Rule: Commercial Property</div>
                  <div className="text-xs text-gray-600">
                    IF user selects "Commercial property" → THEN hide "How many bedrooms?" (not applicable)
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderLocalities = () => {
    const cityId = viewState.type === 'localities' ? viewState.cityId : '';
    const cityName = viewState.type === 'localities' ? viewState.cityName : '';
    const cityLocalities = localities.filter(locality => locality.cityId === cityId);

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
      case 'advanced-forms':
        return renderAdvancedForms();
      case 'leads':
        return renderLeads();
      case 'contact-leads':
        return renderContactLeads();
      case 'professionals':
        return renderProfessionals();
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

      {/* Lead Detail Popup */}
      {renderLeadDetailPopup()}
      
      {/* Lead Edit Dialog */}
      <Dialog open={!!editingLead} onOpenChange={() => setEditingLead(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Lead - {editingLead?.customerName}</DialogTitle>
          </DialogHeader>
          {editingLead && (
            <LeadEditForm
              lead={editingLead}
              onSave={handleSaveLead}
              onCancel={() => setEditingLead(null)}
            />
          )}
        </DialogContent>
      </Dialog>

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

      {/* Lead Form Builder Dialog */}
      <Dialog open={leadFormDialog.open} onOpenChange={(open) => setLeadFormDialog(prev => ({ ...prev, open }))}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Manage Lead Form - {leadFormDialog.categoryName}</DialogTitle>
            <p className="text-sm text-gray-600">
              Create and customize the lead form for this category. Fields will appear as a multi-step form on the frontend.
            </p>
          </DialogHeader>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[70vh]">
            {/* Left Side - Form Fields Builder */}
            <div className="space-y-4 overflow-y-auto pr-4">
              <div className="flex items-center justify-between sticky top-0 bg-white py-2 z-10 border-b">
                <h3 className="text-lg font-semibold">Form Fields ({leadFormDialog.fields.length})</h3>
                <Button onClick={addFormField} size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Field
                </Button>
              </div>

              {leadFormDialog.fields.map((field, index) => (
                <Card key={field.id} className="border">
                  <div className="p-4">
                    {/* Field Header - Always Visible */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium text-gray-600">#{index + 1}</span>
                        <span className="font-medium">{field.label || 'Untitled Field'}</span>
                        <Badge variant="outline" className="text-xs">{field.type}</Badge>
                        {field.required && <Badge variant="secondary" className="text-xs">Required</Badge>}
                      </div>
                      <div className="flex items-center space-x-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setExpandedField(expandedField === field.id ? null : field.id)}
                          className="p-1 h-8 w-8"
                        >
                          {expandedField === field.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFormField(field.id)}
                          className="text-red-600 hover:text-red-800 p-1 h-8 w-8"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Field Settings - Collapsible */}
                    {expandedField === field.id && (
                      <div className="space-y-3 pt-3 border-t">
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <Label htmlFor={`label-${field.id}`} className="text-sm">Field Label</Label>
                            <Input
                              id={`label-${field.id}`}
                              value={field.label}
                              onChange={(e) => updateFormField(field.id, { label: e.target.value })}
                              placeholder="Field label"
                              className="h-9"
                            />
                          </div>
                          
                          <div>
                            <Label htmlFor={`placeholder-${field.id}`} className="text-sm">Placeholder</Label>
                            <Input
                              id={`placeholder-${field.id}`}
                              value={field.placeholder}
                              onChange={(e) => updateFormField(field.id, { placeholder: e.target.value })}
                              placeholder="Placeholder text"
                              className="h-9"
                            />
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <Label htmlFor={`type-${field.id}`} className="text-sm">Field Type</Label>
                            <Select value={field.type} onValueChange={(value) => updateFormField(field.id, { type: value as any })}>
                              <SelectTrigger className="h-9">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="text">Text Input</SelectItem>
                                <SelectItem value="email">Email</SelectItem>
                                <SelectItem value="phone">Phone</SelectItem>
                                <SelectItem value="textarea">Text Area</SelectItem>
                                <SelectItem value="select">Dropdown</SelectItem>
                                <SelectItem value="checkbox">Checkbox</SelectItem>
                                <SelectItem value="radio">Radio Button</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          
                          <div className="flex items-center space-x-2 pt-6">
                            <input
                              type="checkbox"
                              id={`required-${field.id}`}
                              checked={field.required}
                              onChange={(e) => updateFormField(field.id, { required: e.target.checked })}
                              className="rounded"
                            />
                            <Label htmlFor={`required-${field.id}`} className="text-sm">Required Field</Label>
                          </div>
                        </div>
                        
                        {(field.type === 'select' || field.type === 'radio') && (
                          <div>
                            <Label className="text-sm">Options (one per line)</Label>
                            <textarea
                              className="w-full mt-1 p-2 border rounded-md text-sm"
                              rows={3}
                              value={field.options?.join('\n') || ''}
                              onChange={(e) => updateFormField(field.id, { 
                                options: e.target.value.split('\n').filter(opt => opt.trim()) 
                              })}
                              placeholder="Option 1&#10;Option 2&#10;Option 3"
                            />
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </Card>
              ))}
              
              {leadFormDialog.fields.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  <FileText className="w-16 h-16 mx-auto mb-4 opacity-30" />
                  <p className="font-medium">No form fields added yet</p>
                  <p className="text-sm">Click "Add Field" to create your first field</p>
                </div>
              )}
            </div>

            {/* Right Side - Form Preview */}
            <div className="border-l pl-6">
              <div className="sticky top-0 bg-white pb-4 border-b mb-4">
                <h3 className="text-lg font-semibold">Live Preview</h3>
                <p className="text-sm text-gray-600">See how your form will appear to users</p>
              </div>
              
              <div className="overflow-y-auto" style={{ height: 'calc(70vh - 100px)' }}>
                <Card className="p-6 bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200">
                  <div className="text-center mb-6">
                    <h4 className="text-xl font-bold text-gray-900 mb-2">Get Quotes for {leadFormDialog.categoryName}</h4>
                    <p className="text-gray-600">Fill out this multi-step form to receive tailored quotes</p>
                  </div>
                  
                  <div className="space-y-6">
                    {leadFormDialog.fields.map((field, index) => (
                      <div key={field.id} className="bg-white p-4 rounded-lg border">
                        <div className="flex items-center mb-3">
                          <div className="w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                            {index + 1}
                          </div>
                          <Label className="text-base font-medium">
                            {field.label}
                            {field.required && <span className="text-red-500 ml-1">*</span>}
                          </Label>
                        </div>
                        
                        {field.type === 'textarea' ? (
                          <textarea
                            placeholder={field.placeholder}
                            className="w-full p-3 border rounded-md bg-gray-50"
                            disabled
                            rows={3}
                          />
                        ) : field.type === 'select' ? (
                          <Select disabled>
                            <SelectTrigger className="bg-gray-50">
                              <SelectValue placeholder={field.placeholder} />
                            </SelectTrigger>
                            <SelectContent>
                              {field.options?.map(option => (
                                <SelectItem key={option} value={option}>{option}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        ) : field.type === 'checkbox' ? (
                          <div className="flex items-center space-x-2">
                            <input type="checkbox" disabled className="rounded" />
                            <span className="text-gray-600">{field.placeholder}</span>
                          </div>
                        ) : field.type === 'radio' ? (
                          <div className="space-y-2">
                            {field.options?.map(option => (
                              <div key={option} className="flex items-center space-x-2">
                                <input type="radio" disabled className="rounded" />
                                <span className="text-gray-600">{option}</span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <Input
                            type={field.type}
                            placeholder={field.placeholder}
                            disabled
                            className="bg-gray-50"
                          />
                        )}
                      </div>
                    ))}
                    
                    {leadFormDialog.fields.length > 0 && (
                      <div className="text-center pt-4">
                        <Button className="px-8 py-3 bg-purple-600 hover:bg-purple-700" disabled>
                          Get My Quotes
                        </Button>
                      </div>
                    )}
                    
                    {leadFormDialog.fields.length === 0 && (
                      <div className="text-center py-8 text-gray-400">
                        <p>Your form preview will appear here</p>
                        <p className="text-sm">Add fields to see the preview</p>
                      </div>
                    )}
                  </div>
                </Card>
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-3">
            <Button variant="outline" onClick={() => setLeadFormDialog(prev => ({ ...prev, open: false }))}>
              Cancel
            </Button>
            <Button onClick={saveLeadForm}>
              Save Lead Form
            </Button>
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

// Professional Form Component
function ProfessionalForm({ 
  professional, 
  onSave, 
  onCancel 
}: { 
  professional: Professional | null; 
  onSave: (data: any) => void; 
  onCancel: () => void; 
}) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      businessName: professional?.businessName || '',
      bio: professional?.bio || '',
      services: professional?.services || '',
      contactPhone: professional?.contactPhone || '',
      contactEmail: professional?.contactEmail || '',
      hourlyRate: professional?.hourlyRate || 0,
      experience: professional?.experience || 0,
      isVerified: professional?.isVerified || false,
      isActive: professional?.isActive ?? true,
    }
  });

  const onSubmit = (data: any) => {
    const professionalData = {
      ...data,
      ...(professional ? { id: professional.id } : {}),
      hourlyRate: Number(data.hourlyRate),
      experience: Number(data.experience),
    };
    onSave(professionalData);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="businessName">Business Name *</Label>
          <Input
            id="businessName"
            {...register("businessName", { required: "Business name is required" })}
            placeholder="Enter business name"
          />
          {errors.businessName && (
            <p className="text-sm text-red-600 mt-1">{errors.businessName.message}</p>
          )}
        </div>
        
        <div>
          <Label htmlFor="services">Services</Label>
          <Input
            id="services"
            {...register("services")}
            placeholder="e.g., Plumbing, Electrical, Cleaning"
          />
        </div>
        
        <div>
          <Label htmlFor="contactPhone">Phone</Label>
          <Input
            id="contactPhone"
            {...register("contactPhone")}
            placeholder="Contact phone number"
          />
        </div>
        
        <div>
          <Label htmlFor="contactEmail">Email</Label>
          <Input
            id="contactEmail"
            type="email"
            {...register("contactEmail")}
            placeholder="Contact email"
          />
        </div>
        
        <div>
          <Label htmlFor="hourlyRate">Hourly Rate ($)</Label>
          <Input
            id="hourlyRate"
            type="number"
            min="0"
            step="0.01"
            {...register("hourlyRate")}
            placeholder="0.00"
          />
        </div>
        
        <div>
          <Label htmlFor="experience">Experience (Years)</Label>
          <Input
            id="experience"
            type="number"
            min="0"
            {...register("experience")}
            placeholder="0"
          />
        </div>
      </div>
      
      <div>
        <Label htmlFor="bio">Bio</Label>
        <RichTextEditor
          value={watch("bio") || ''}
          onChange={(value) => setValue("bio", value)}
          placeholder="Professional bio and description"
          className="mt-1"
        />
      </div>
      
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="isVerified"
            {...register("isVerified")}
            className="rounded"
          />
          <Label htmlFor="isVerified">Verified</Label>
        </div>
        
        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="isActive"
            {...register("isActive")}
            className="rounded"
          />
          <Label htmlFor="isActive">Active</Label>
        </div>
      </div>
      
      <div className="flex justify-end space-x-3 pt-4 border-t">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          {professional ? 'Update Professional' : 'Create Professional'}
        </Button>
      </div>
    </form>
  );
}