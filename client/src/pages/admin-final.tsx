import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RichTextEditor } from "@/components/ui/rich-text-editor";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { 
  Plus, Edit, Trash2, MapPin, Settings, ArrowLeft, ChevronRight, 
  BarChart3, User, LogOut, Lock, Home, Menu, X, FileText, ChevronDown, ChevronUp 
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
  | { type: 'child-categories'; parentId: string; parentName: string };

const sidebarItems = [
  { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
  { id: 'locations', label: 'Locations', icon: MapPin },
  { id: 'categories', label: 'Categories', icon: Settings },
];

export default function AdminFinal() {
  const [viewState, setViewState] = useState<ViewState>({ type: 'dashboard' });
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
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

  // Mutations (same as before)
  const createCountryMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("/api/admin/countries", {
        method: "POST",
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/countries"] });
      toast({ title: "Country added successfully" });
      setShowAddDialog(false);
    },
  });

  const updateCountryMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      return await apiRequest(`/api/admin/countries/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/countries"] });
      toast({ title: "Country updated successfully" });
      setEditingItem(null);
    },
  });

  const deleteCountryMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest(`/api/admin/countries/${id}`, {
        method: "DELETE",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/countries"] });
      toast({ title: "Country deleted successfully" });
    },
  });

  const createCityMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("/api/admin/cities", {
        method: "POST",
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/cities"] });
      toast({ title: "City added successfully" });
      setShowAddDialog(false);
    },
  });

  const updateCityMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      return await apiRequest(`/api/admin/cities/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/cities"] });
      toast({ title: "City updated successfully" });
      setEditingItem(null);
    },
  });

  const deleteCityMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest(`/api/admin/cities/${id}`, {
        method: "DELETE",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/cities"] });
      toast({ title: "City deleted successfully" });
    },
  });

  const createLocalityMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("/api/admin/localities", {
        method: "POST",
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/localities"] });
      toast({ title: "Locality added successfully" });
      setShowAddDialog(false);
    },
  });

  const createCategoryMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("/api/admin/categories", {
        method: "POST",
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
      toast({ title: "Category added successfully" });
      setShowAddDialog(false);
    },
  });

  const updateCategoryMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      return await apiRequest(`/api/admin/categories/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
      toast({ title: "Category updated successfully" });
      setEditingItem(null);
    },
  });

  const deleteCategoryMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest(`/api/admin/categories/${id}`, {
        method: "DELETE",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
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
          createCategoryMutation.mutate({ ...data, parentId: null, level: 0 });
          break;
        case 'child-categories':
          createCategoryMutation.mutate({ ...data, parentId: viewState.parentId, level: 1 });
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
              (item.id === 'categories' && ['parent-categories', 'child-categories'].includes(viewState.type));
            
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
          <Table>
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
              {countries.map((country) => {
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
            <Table>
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
                {countryCities.map((city) => {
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
    const parentCategories = categories.filter(c => c.level === 0);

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
            <Table>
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
                {parentCategories.map((category) => {
                  const childCount = categories.filter(c => c.parentId === category.id && c.level === 1).length;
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
    const childCategories = categories.filter(c => c.parentId === viewState.parentId && c.level === 1);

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
            <Table>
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
                {childCategories.map((category) => (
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

  const renderContent = () => {
    switch (viewState.type) {
      case 'dashboard':
        return renderDashboard();
      case 'countries':
        return renderCountries();
      case 'cities':
        return renderCities();
      case 'parent-categories':
        return renderParentCategories();
      case 'child-categories':
        return renderChildCategories();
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
  countries 
}: { 
  viewState: ViewState;
  editingItem: any;
  onSave: (data: any) => void; 
  onCancel: () => void;
  countries: Country[];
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